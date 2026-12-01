"use client";

import { useAdminSection } from "@/components/pages/admin/admin-section";

export default function AdminSections({
  coffee,
  posts,
}: {
  coffee: React.ReactNode;
  posts: React.ReactNode;
}) {
  const { section } = useAdminSection();

  return <div className="px-10 pb-16">{section === "coffee" ? coffee : posts}</div>;
}
