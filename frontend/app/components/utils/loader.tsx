"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LoaderCircle } from "lucide-react";

type LoadingContextValue = {
  showLoading: (duration?: number) => void;
  hideLoading: () => void;
};

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function usePageLoading() {
  const context = useContext(LoadingContext);

  if (!context) {
    throw new Error("usePageLoading must be used inside LoaderProvider.");
  }

  return context;
}

export default function LoaderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hideLoading = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setVisible(false);
  }, []);

  const showLoading = useCallback((duration = 15000) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setVisible(true);
    timeoutRef.current = setTimeout(() => {
      setVisible(false);
      timeoutRef.current = null;
    }, duration);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest("a");

      if (
        link &&
        link.href &&
        !link.hasAttribute("download") &&
        link.target !== "_blank" &&
        link.origin === window.location.origin
      ) {
        showLoading(2000);
      }
    };

    const handleSubmit = () => {
      showLoading(15000);
    };

    const handleCustomStart = () => showLoading(15000);
    const handleCustomEnd = () => hideLoading();

    document.addEventListener("click", handleDocumentClick, true);
    document.addEventListener("submit", handleSubmit, true);
    window.addEventListener("app:loading:start", handleCustomStart);
    window.addEventListener("app:loading:end", handleCustomEnd);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      document.removeEventListener("submit", handleSubmit, true);
      window.removeEventListener("app:loading:start", handleCustomStart);
      window.removeEventListener("app:loading:end", handleCustomEnd);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [hideLoading, showLoading]);

  return (
    <LoadingContext.Provider value={{ showLoading, hideLoading }}>
      {children}
      {visible && (
        <div
          role="status"
          aria-live="polite"
          aria-label="Loading"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-[2px]"
        >
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-7 py-6 shadow-xl border border-blue-100">
            <LoaderCircle className="h-10 w-10 animate-spin text-blue-600" />
            <span className="text-sm font-semibold text-blue-950">
              Please wait...
            </span>
          </div>
        </div>
      )}
    </LoadingContext.Provider>
  );
}
