// MENTO SMS Parser — extracts bank transactions from SMS text.
// Designed to be fed by a native Android SMS listener (Capacitor / RN bridge)
// or used standalone with pasted/simulated messages in the web preview.

export type TxnType = "debit" | "credit";

export type Category =
  | "Food & Drink"
  | "Shopping"
  | "Transport"
  | "Bills & Utilities"
  | "Entertainment"
  | "Groceries"
  | "Health"
  | "Travel"
  | "Salary"
  | "Transfer"
  | "Investment"
  | "Other";

export type ParsedTxn = {
  id: string;
  type: TxnType;
  amount: number;
  bank: string;
  merchant: string;
  category: Category;
  refId?: string;
  balance?: number;
  rawSms: string;
  receivedAt: number;
};

const BANK_PATTERNS: Array<{ name: string; re: RegExp }> = [
  { name: "HDFC Bank", re: /\bHDFC\b/i },
  { name: "ICICI Bank", re: /\bICICI\b/i },
  { name: "SBI", re: /\b(SBI|State Bank)\b/i },
  { name: "Axis Bank", re: /\bAXIS\b/i },
  { name: "Kotak", re: /\bKOTAK\b/i },
  { name: "Yes Bank", re: /\bYES BANK\b/i },
  { name: "IndusInd", re: /\bINDUSIND\b/i },
  { name: "PNB", re: /\bPNB\b/i },
  { name: "BOB", re: /\b(BOB|Bank of Baroda)\b/i },
  { name: "IDFC FIRST", re: /\bIDFC\b/i },
  { name: "Paytm Bank", re: /\bPAYTM\b/i },
  { name: "Federal Bank", re: /\bFEDERAL\b/i },
];

const MERCHANT_HINTS: Array<{ key: RegExp; name: string; category: Category }> = [
  { key: /\b(swiggy|zomato|dominos|mcdonald|kfc|starbucks|cafe|coffee|restaurant)\b/i, name: "Food Order", category: "Food & Drink" },
  { key: /\b(amazon|flipkart|myntra|ajio|nykaa|meesho)\b/i, name: "Shopping", category: "Shopping" },
  { key: /\b(uber|ola|rapido|metro|irctc|petrol|fuel|hpcl|iocl|bpcl)\b/i, name: "Transport", category: "Transport" },
  { key: /\b(bigbasket|blinkit|zepto|dmart|grofers|reliance fresh)\b/i, name: "Groceries", category: "Groceries" },
  { key: /\b(netflix|spotify|hotstar|prime|youtube|disney)\b/i, name: "Subscription", category: "Entertainment" },
  { key: /\b(electricity|airtel|jio|vi |vodafone|bsnl|broadband|gas bill|water bill|tata power)\b/i, name: "Utility Bill", category: "Bills & Utilities" },
  { key: /\b(apollo|pharma|hospital|clinic|medplus|1mg|pharmeasy)\b/i, name: "Health", category: "Health" },
  { key: /\b(makemytrip|goibibo|cleartrip|indigo|vistara|airindia|oyo|booking)\b/i, name: "Travel", category: "Travel" },
  { key: /\b(salary|payroll|sal credit|stipend)\b/i, name: "Salary", category: "Salary" },
  { key: /\b(zerodha|groww|upstox|coin|mutual fund|sip|nps|ppf)\b/i, name: "Investment", category: "Investment" },
];

const AMOUNT_RE = /(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i;
const DEBIT_RE = /\b(debit(?:ed)?|spent|paid|withdrawn|purchase|sent|deducted)\b/i;
const CREDIT_RE = /\b(credit(?:ed)?|received|deposited|refund|added|cashback)\b/i;
const REF_RE = /\b(?:ref(?:no|erence)?|txn|utr|imps|upi)[\s:#-]*([A-Z0-9]{6,})/i;
const BAL_RE = /\b(?:bal(?:ance)?|avl bal)[\s:.is]*(?:rs\.?|inr|₹)?\s*([0-9,]+(?:\.[0-9]{1,2})?)/i;
const MERCHANT_AT_RE = /\b(?:at|to|towards|for|vpa|@)\s+([A-Z][A-Za-z0-9 &._'-]{2,40})/;
const MERCHANT_FROM_RE = /\bfrom\s+([A-Z][A-Za-z0-9 &._'-]{2,40})/;

function parseAmount(raw: string): number | null {
  const m = raw.match(AMOUNT_RE);
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ""));
  return Number.isFinite(n) ? n : null;
}

function detectBank(raw: string): string {
  for (const b of BANK_PATTERNS) if (b.re.test(raw)) return b.name;
  return "Bank";
}

function detectType(raw: string): TxnType | null {
  const isDebit = DEBIT_RE.test(raw);
  const isCredit = CREDIT_RE.test(raw);
  if (isDebit && !isCredit) return "debit";
  if (isCredit && !isDebit) return "credit";
  if (isCredit) return "credit";
  if (isDebit) return "debit";
  return null;
}

function detectMerchant(raw: string, type: TxnType): { name: string; category: Category } {
  for (const h of MERCHANT_HINTS) if (h.key.test(raw)) return { name: h.name, category: h.category };
  const m = type === "credit" ? raw.match(MERCHANT_FROM_RE) : raw.match(MERCHANT_AT_RE);
  if (m) {
    const name = m[1].trim().replace(/\s+/g, " ").slice(0, 32);
    return { name, category: type === "credit" ? "Transfer" : "Other" };
  }
  return {
    name: type === "credit" ? "Incoming Transfer" : "Merchant",
    category: type === "credit" ? "Transfer" : "Other",
  };
}

function makeId(amount: number, refId: string | undefined, ts: number): string {
  const bucket = Math.floor(ts / 60_000);
  return `${amount}-${refId ?? "noref"}-${bucket}`;
}

export function parseSms(raw: string, receivedAt: number = Date.now()): ParsedTxn | null {
  if (!raw || raw.length < 8) return null;
  const amount = parseAmount(raw);
  if (amount === null) return null;
  const type = detectType(raw);
  if (!type) return null;

  const bank = detectBank(raw);
  const refMatch = raw.match(REF_RE);
  const refId = refMatch?.[1];
  const balMatch = raw.match(BAL_RE);
  const balance = balMatch ? Number(balMatch[1].replace(/,/g, "")) : undefined;
  const { name: merchant, category } = detectMerchant(raw, type);

  return { id: makeId(amount, refId, receivedAt), type, amount, bank, merchant, category, refId, balance, rawSms: raw, receivedAt };
}

export const SAMPLE_SMS: string[] = [
  "INR 499.00 debited from HDFC Bank A/c XX1234 on 08-May-26 at SWIGGY. UPI Ref 412345678901. Avl bal: Rs 48,210.55",
  "Rs.84,000 credited to your SBI A/c XX9981 on 01-May-26 by SALARY ACME INC. Bal: Rs 1,32,450",
  "ICICI: Rs 2,199 spent on Card XX44 at AMAZON on 07-May-26. Avl Lmt Rs 1,42,800",
  "₹310 paid to UBER INDIA via UPI from Axis Bank A/c. UPI Ref 998877665544",
  "Kotak: Rs 1,840 debited towards ELECTRICITY BILL TATA POWER. Bal Rs 46,370",
  "₹2,500 received from RAHUL SHARMA in your HDFC A/c via IMPS Ref 778899001122",
  "Rs 649 debited from Yes Bank for NETFLIX SUBSCRIPTION. Bal Rs 12,440",
  "₹15,000 invested in ZERODHA via UPI from your ICICI A/c. Ref 556677889900",
];
