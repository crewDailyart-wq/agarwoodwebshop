import { shippingNotice } from "@/content/site";

/**
 * The owners' away notice. "bar" is the slim strip at the very top of every page;
 * "box" is the framed version shown at checkout and on order confirmations.
 */
export function ShippingNotice({ variant = "box" }: { variant?: "bar" | "box" }) {
  if (!shippingNotice) return null;

  if (variant === "bar") {
    return (
      <div role="note" className="relative z-10 bg-gold px-5 py-3 text-center sm:px-8 sm:py-3.5">
        <p className="mx-auto max-w-5xl text-[0.95rem] font-medium leading-snug text-ink sm:text-base">
          {shippingNotice}
        </p>
      </div>
    );
  }

  return (
    <aside role="note" className="mb-10 max-w-2xl border border-gold-line bg-gold/10 p-5">
      <p className="eyebrow eyebrow-gold mb-2">Please note</p>
      <p className="leading-relaxed text-ivory">{shippingNotice}</p>
    </aside>
  );
}
