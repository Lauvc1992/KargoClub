"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { BundleId } from "@/lib/catalog";
import { track } from "@/lib/track";
import { CheckoutModal } from "./CheckoutModal";

type OrderState = {
  bundle: BundleId;
  setBundle: (b: BundleId) => void;
  bikeBrand: string;
  setBikeBrand: (b: string) => void;
  openOrder: (source: string, bundle?: BundleId) => void;
};

const OrderContext = createContext<OrderState | null>(null);

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside <OrderProvider>");
  return ctx;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [bundle, setBundle] = useState<BundleId>("combi");
  const [bikeBrand, setBikeBrand] = useState("");
  const [open, setOpen] = useState(false);
  const viewTracked = useRef(false);

  // One page_view per browser tab session (refreshes don't inflate the numbers).
  useEffect(() => {
    if (viewTracked.current) return;
    viewTracked.current = true;
    try {
      if (sessionStorage.getItem("kc_viewed")) return;
      sessionStorage.setItem("kc_viewed", "1");
    } catch {
      /* private mode: still track */
    }
    track("page_view");
  }, []);

  const openOrder = useCallback(
    (source: string, chosen?: BundleId) => {
      const b = chosen ?? bundle;
      if (chosen) setBundle(chosen);
      setOpen(true);
      track("order_intent_click", { bundle: b, bikeBrand: bikeBrand || undefined, source });
    },
    [bundle, bikeBrand],
  );

  return (
    <OrderContext.Provider value={{ bundle, setBundle, bikeBrand, setBikeBrand, openOrder }}>
      {children}
      {open && <CheckoutModal onClose={() => setOpen(false)} />}
    </OrderContext.Provider>
  );
}

type OrderButtonProps = {
  source: string;
  bundle?: BundleId;
  className?: string;
  children: ReactNode;
};

export function OrderButton({ source, bundle, className, children }: OrderButtonProps) {
  const { openOrder } = useOrder();
  return (
    <button type="button" onClick={() => openOrder(source, bundle)} className={className}>
      {children}
    </button>
  );
}
