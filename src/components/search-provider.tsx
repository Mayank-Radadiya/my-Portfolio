"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { SearchDialog as MinecraftSearchDialog } from "@/components/search-dialog";
import { SearchDialog as ClassicSearchDialog } from "@/components/classic/search-dialog";
import { useUiTheme } from "@/components/ui-theme-provider";

interface SearchContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  openSearch: () => void;
  closeSearch: () => void;
}

const SearchContext = createContext<SearchContextValue>({
  open: false,
  setOpen: () => {},
  openSearch: () => {},
  closeSearch: () => {},
});

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const { isClean } = useUiTheme();
  const [open, setOpen] = useState(false);

  const openSearch = useCallback(() => setOpen(true), []);
  const closeSearch = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ open, setOpen, openSearch, closeSearch }),
    [open, openSearch, closeSearch],
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
      {isClean ? (
        <ClassicSearchDialog open={open} onOpenChange={setOpen} />
      ) : (
        <MinecraftSearchDialog open={open} onOpenChange={setOpen} />
      )}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  return useContext(SearchContext);
}
