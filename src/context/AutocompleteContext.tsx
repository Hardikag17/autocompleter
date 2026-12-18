"use client";

import { createContext, useContext, useMemo, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";

type State = { query: string };
type Action = { type: "SET_QUERY"; payload: string };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };
    default:
      return state;
  }
};

const AutocompleteContext = createContext<{
  state: State;
  dispatch: Dispatch<Action>;
} | null>(null);

export function AutocompleteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { query: "" });
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <AutocompleteContext.Provider value={value}>
      {children}
    </AutocompleteContext.Provider>
  );
}

export function useAutocomplete() {
  const context = useContext(AutocompleteContext);
  if (!context)
    throw new Error("useAutocomplete must be used within AutocompleteProvider");
  return context;
}
