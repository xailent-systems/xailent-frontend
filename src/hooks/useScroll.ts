import { useEffect } from "react";

export function useScroll() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
}