"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/track";
import { CheckoutModal } from "./CheckoutModal";

type OrderState = {
  bikeBrand: string;
  setBikeBrand: (b: string) => void;
  openOrder: (source: string) => void;
};

const OrderContext = createContext<OrderState | null>(null);

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [bikeBrand, setBikeBrand] = useState("");
  const [open, setOpen] = useState(false);
  const viewTracked = useRef(false);

  // One page_view per page load.
  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    track("page_view");
  }, []);

  const openOrder = useCallback(
    (source: string) => {
      setOpen(true);
      track("order_intent_click", { bikeBrand: bikeBrand || undefined, source });
    },
    [bikeBrand],
  );
  const closeOrder = useCallback(() => setOpen(false), []);

  return (
    <OrderContext.Provider value={{ bikeBrand, setBikeBrand, openOrder }}>
      {children}
      {open && <CheckoutModal onClose={closeOrder} />}
    </OrderContext.Provider>
  );
}

type OrderButtonProps = {
  source: string;
  className?: string;
  children: ReactNode;
};

export function OrderButton({ source, className, children }: OrderButtonProps) {
  const { openOrder } = useOrder();
  return (
    <button type="button" onClick={() => openOrder(source)} className={className}>
      {children}
    </button>
  );
}
