"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import type { Project } from "@/content/projects";

type ModalContextValue = {
  // Stays set after closing so the content is still there during the exit animation.
  active: Project | null;
  isOpen: boolean;
  open: (project: Project, trigger: HTMLElement) => void;
  close: () => void;
  // The button that opened the popup. Focus returns to it on close.
  triggerRef: RefObject<HTMLElement | null>;
};

const ModalContext = createContext<ModalContextValue | null>(null);

export function WorksModalProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(project);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ active, isOpen, open, close, triggerRef }),
    [active, isOpen, open, close],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useWorksModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useWorksModal must be used within WorksModalProvider");
  return ctx;
}
