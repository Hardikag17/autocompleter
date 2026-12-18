import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProductSearchResponseSchema, type Product } from "@/types/product";
import { DEBOUNCE_MS, ENDPOINTS, MIN_QUERY_LENGTH } from "@/utils/constants";

const fetchProducts = async (
  query: string,
  signal: AbortSignal,
): Promise<Product[]> => {
  const res = await fetch(
    `${ENDPOINTS.productSearch}?q=${encodeURIComponent(query)}`,
    { signal },
  );
  if (!res.ok) throw new Error("Failed to fetch products");

  const result = ProductSearchResponseSchema.safeParse(await res.json());
  if (!result.success) throw new Error("Invalid response from server");

  return result.data.products;
};

export function useProductSearch(query: string) {
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(
      () => setDebouncedQuery(query.trim()),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [query]);

  return useQuery({
    queryKey: ["products", debouncedQuery],
    queryFn: ({ signal }) => fetchProducts(debouncedQuery, signal),
    enabled: debouncedQuery.length >= MIN_QUERY_LENGTH,
  });
}
