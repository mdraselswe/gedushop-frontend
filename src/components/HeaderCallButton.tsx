import { Phone } from "lucide-react";
import { PHONE, PHONE_DISPLAY } from "@/lib/contact";
import { T } from "@/lib/i18n";

/**
 * Call-to-order, in the header.
 *
 * The number was only ever in the footer and on the contact page — three
 * scrolls and a page load away from the product somebody had a question
 * about. For a shop this size the phone closes sales the cart doesn't, so it
 * belongs where the cart is.
 *
 * Two shapes rather than one that fits badly. On a wide screen there is room
 * to show the digits, and a number you can read is worth more than a button
 * you have to trust — people dial from a second phone, or note it down. On a
 * narrow one the header row is already logo, search, wishlist and cart, so it
 * shrinks to the same round icon those two use and lets `tel:` do the work,
 * which is what a phone will do with it anyway.
 */
export default function HeaderCallButton() {
  return (
    <a
      href={`tel:${PHONE}`}
      className="flex size-10 shrink-0 items-center justify-center rounded-full text-coral-500 transition-colors hover:bg-coral-50 xl:size-auto xl:gap-2 xl:rounded-xl xl:px-2.5 xl:py-1"
    >
      <span className="sr-only"><T en={`Call to order: ${PHONE_DISPLAY}`}>{`অর্ডার করতে কল করুন: ${PHONE_DISPLAY}`}</T></span>
      <Phone className="size-5" strokeWidth={2.25} />
      {/* Hidden rather than absent on mobile: one element, so the number can
          never say two different things on two screen sizes. */}
      <span className="hidden text-left leading-tight xl:block">
        <span className="block text-xs font-medium text-plum-500"><T en="Call to order">অর্ডার করতে কল করুন</T></span>
        <span className="block text-sm font-semibold tabular-nums text-plum-700">
          {PHONE_DISPLAY}
        </span>
      </span>
    </a>
  );
}
