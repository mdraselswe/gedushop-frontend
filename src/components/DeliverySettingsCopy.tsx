"use client";

import { formatTaka, useStoreSettings } from "@/context/StoreSettingsContext";
import { useT } from "@/lib/i18n";

export function DeliveryChargesList() {
  const t = useT();
  const settings = useStoreSettings();
  return (
    <ul>
      <li>{t("ঢাকার ভেতরে:", "Inside Dhaka:")} {formatTaka(settings.insideDhakaCharge)}</li>
      <li>{t("ঢাকার বাইরে:", "Outside Dhaka:")} {formatTaka(settings.outsideDhakaCharge)}</li>
      <li>{t(`${formatTaka(settings.freeDeliveryMinimum)} বা তার বেশি অর্ডারে ডেলিভারি ফ্রি`, `Free delivery on orders of ${formatTaka(settings.freeDeliveryMinimum)} or more`)}</li>
    </ul>
  );
}

export function DeliveryFaqAnswer() {
  const t = useT();
  const settings = useStoreSettings();
  return (
    <>
      {t(`ঢাকায় ${formatTaka(settings.insideDhakaCharge)}, ঢাকার বাইরে ${formatTaka(settings.outsideDhakaCharge)}। ${formatTaka(settings.freeDeliveryMinimum)} বা তার বেশি অর্ডারে সারা বাংলাদেশে ডেলিভারি ফ্রি।`, `Inside Dhaka ${formatTaka(settings.insideDhakaCharge)}, outside Dhaka ${formatTaka(settings.outsideDhakaCharge)}. Orders of ${formatTaka(settings.freeDeliveryMinimum)} or more get free delivery anywhere in Bangladesh.`)}
    </>
  );
}

