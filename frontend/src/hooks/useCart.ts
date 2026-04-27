"use client";

import { useCallback, useEffect, useState } from "react";
import { cartService } from "@/services/cart.service";
import type { Cart } from "@/types";

export function useCart() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCart = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setCart(await cartService.current());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load cart.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  return { cart, loading, error, loadCart, setCart };
}
