import { PRODUCT } from "@/lib/catalog";
import { Wordmark } from "./Logo";
import { OrderButton } from "./OrderContext";

export function Header() {
  return (
    <>
      <div className="bg-moss px-4 py-2 text-center text-xs font-medium leading-snug text-sand sm:text-sm">
        Gratis verzending in BE &amp; NL<span className="hidden sm:inline"> • 100% universeel: past op élke bakfiets</span> • zonder boren
      </div>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-sand/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a href="#" aria-label="KargoClub home" className="shrink-0">
            <Wordmark className="h-10 w-auto sm:h-12" />
          </a>
          <OrderButton
            source="navbar"
            className="min-h-11 rounded-full bg-ochre px-4 py-2.5 text-sm font-bold text-ink shadow-sm transition hover:bg-ochre-hover sm:px-5"
          >
            Bestel nu — {PRODUCT.price}
          </OrderButton>
        </div>
      </header>
    </>
  );
}
