import { useSyncExternalStore } from "react";
import { parseSms, type ParsedTxn } from "./smsParser";

type Listener = () => void;
const listeners = new Set<Listener>();
let txns: ParsedTxn[] = [];
let permissionGranted = false;

function emit() {
  txns = [...txns];
  listeners.forEach((l) => l());
}

export function ingestSms(raw: string, receivedAt: number = Date.now()): ParsedTxn | null {
  const t = parseSms(raw, receivedAt);
  if (!t) return null;
  if (txns.some((x) => x.id === t.id)) return null;
  txns = [t, ...txns].slice(0, 200);
  emit();
  return t;
}

export function clearTxns() {
  txns = [];
  emit();
}

export function setPermission(v: boolean) {
  permissionGranted = v;
  emit();
}

const subscribe = (cb: Listener) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

export function useTxns(): ParsedTxn[] {
  return useSyncExternalStore(subscribe, () => txns, () => txns);
}

export function usePermission(): boolean {
  return useSyncExternalStore(subscribe, () => permissionGranted, () => permissionGranted);
}
