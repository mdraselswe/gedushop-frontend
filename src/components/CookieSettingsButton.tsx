"use client";

import { CONSENT_OPEN } from "@/lib/consent";
import { T } from "@/lib/i18n";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN))}
      className="transition-colors hover:text-coral-300"
    >
      <T en="Cookies">কুকি</T>
    </button>
  );
}
