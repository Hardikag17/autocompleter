"use client";

import type { ChangeEvent } from "react";
import { useAutocomplete } from "@/context/AutocompleteContext";
import { useProductSearch } from "@/hooks/useProductSearch";

export default function Autocompleter() {
  const { state, dispatch } = useAutocomplete();
  const {
    data: results = [],
    isFetching,
    error,
  } = useProductSearch(state.query);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    dispatch({ type: "SET_QUERY", payload: e.target.value });

  return (
    <div>
      <input
        value={state.query}
        onChange={handleChange}
        placeholder="Search products"
      />

      {isFetching && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      <ul>
        {results.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
}
