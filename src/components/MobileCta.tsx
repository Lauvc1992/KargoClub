"use client";

import { useEffect, useState } from "react";
import { BUNDLES } from "@/lib/catalog";
import { useOrder } from "./OrderContext";

/** Sticky bottom bar on mobile, shown once the hero CTA has scrolled out of view. */
export function MobileCta() {
  const { bundle, openOrder } = useOrder();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 650);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const b = BUNDLES[bundle];
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-sand/95 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <button
        type="button"
        onClick={() => openOrder("mobile_sticky")}
        className="flex w-full items-center justify-between rounded-2xl bg-ochre px-5 py-3.5 font-bold text-moss shadow-lg shadow-ochre/30 active:bg-ochre-hover"
      >
        <span>Nu bestellen</span>
        <span>{b.price}</span>
      </button>
    </div>
  );
}
