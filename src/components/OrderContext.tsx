"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { formatPrice, selectionId, selectionTotal, type Selection } from "@/lib/catalog";
import { track } from "@/lib/track";
import { CheckoutModal } from "./CheckoutModal";

type OrderState = {
  selection: Selection;
  setSelection: (s: Selection) => void;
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
  // The organizer starts unticked: paid extras may not be pre-selected for the customer.
  const [selection, setSelection] = useState<Selection>({ light: "warm-wit", organizer: false });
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
      track("order_intent_click", { bundle: selectionId(selection), bikeBrand: bikeBrand || undefined, source });
    },
    [bikeBrand, selection],
  );
  const closeOrder = useCallback(() => setOpen(false), []);

  return (
    <OrderContext.Provider value={{ selection, setSelection, bikeBrand, setBikeBrand, openOrder }}>
      {children}
      {open && <CheckoutModal onClose={closeOrder} />}
    </OrderContext.Provider>
  );
}

/** Total of what the visitor has picked, so every button always shows the same price. */
export function Total() {
  const { selection } = useOrder();
  return <>{formatPrice(selectionTotal(selection))}</>;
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
