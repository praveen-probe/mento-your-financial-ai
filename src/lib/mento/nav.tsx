import { createContext, useContext, useState, type ReactNode } from "react";

export type DetailScreen =
  | "send"
  | "receive"
  | "bills"
  | "goals"
  | "income"
  | "expenses"
  | "budget"
  | "portfolio";

type Ctx = {
  detail: DetailScreen | null;
  open: (s: DetailScreen) => void;
  close: () => void;
};

const NavCtx = createContext<Ctx>({ detail: null, open: () => {}, close: () => {} });

export function NavProvider({ children }: { children: ReactNode }) {
  const [detail, setDetail] = useState<DetailScreen | null>(null);
  return (
    <NavCtx.Provider value={{ detail, open: setDetail, close: () => setDetail(null) }}>
      {children}
    </NavCtx.Provider>
  );
}

export const useNav = () => useContext(NavCtx);