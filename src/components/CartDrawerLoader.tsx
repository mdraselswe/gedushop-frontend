"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { runWhenIdle } from "@/lib/idle";

const CartDrawer = dynamic(() => import("./CartDrawer"), { ssr: false });

/**
 * The drawer only exists on wide screens and only once it is opened, so phones
 * never download or hydrate it. Wide screens fetch it while idle, so the first
 * add to cart does not wait on the network.
 */
export default function CartDrawerLoader() {
  const { drawerOpen } = useCart();
  const [mounted, setMounted] = useState(false);
  if (drawerOpen && !mounted) setMounted(true);

  useEffect(() => {
    if (window.innerWidth < 1024) return;
    return runWhenIdle(() => void import("./CartDrawer"));
  }, []);

  return mounted ? <CartDrawer /> : null;
}
