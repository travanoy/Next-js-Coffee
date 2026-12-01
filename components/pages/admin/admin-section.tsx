"use client";

import { createContext, useContext, useState } from "react";

export type AdminSection = "coffee" | "posts";

const AdminSectionContext = createContext<{
  section: AdminSection;
  setSection: (section: AdminSection) => void;
} | null>(null);

export function AdminSectionProvider({ children }: { children: React.ReactNode }) {
  const [section, setSection] = useState<AdminSection>("coffee");

  return (
    <AdminSectionContext.Provider value={{ section, setSection }}>
      {children}
    </AdminSectionContext.Provider>
  );
}

export function useAdminSection() {
  const context = useContext(AdminSectionContext);
  if (!context) {
    throw new Error("useAdminSection must be used within AdminSectionProvider");
  }
  return context;
}
