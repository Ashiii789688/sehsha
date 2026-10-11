import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface Ctx {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => boolean; // returns new saved state
  remove: (id: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}
const WishlistContext = createContext<Ctx | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const has = useCallback((id: string) => ids.includes(id), [ids]);
  const toggle = (id: string) => {
    const saved = !ids.includes(id);
    setIds((p) => (saved ? [...p, id] : p.filter((x) => x !== id)));
    return saved;
  };
  const remove = (id: string) => setIds((p) => p.filter((x) => x !== id));
  const showToast = (msg: string) => {
    setToast(msg);
    window.clearTimeout((window as any).__sehshaToast);
    (window as any).__sehshaToast = window.setTimeout(() => setToast(null), 2000);
  };
  return (
    <WishlistContext.Provider value={{ ids, has, toggle, remove, toast, showToast }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const c = useContext(WishlistContext);
  if (!c) throw new Error("useWishlist outside provider");
  return c;
};
