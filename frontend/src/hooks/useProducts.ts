"use client";

import { useEffect, useState } from "react";
import { productsService } from "@/services/products.service";
import type { PaginatedResponse, Product, ProductFilters } from "@/types";

export function useProducts(filters: ProductFilters = {}) {
  const [data, setData] = useState<PaginatedResponse<Product> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    productsService
      .list(filters)
      .then((response) => active && setData(response))
      .catch((err) => active && setError(err instanceof Error ? err.message : "Could not load products."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [JSON.stringify(filters)]);

  return { data, loading, error };
}
