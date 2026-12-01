"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useAdminSection, type AdminSection } from "@/components/pages/admin/admin-section";

const items: { id: AdminSection; label: string }[] = [
  { id: "coffee", label: "Coffee" },
  { id: "posts", label: "Posts" },
];

export function Aside() {
  const { section, setSection } = useAdminSection();

  return (
    <Sidebar>
      <SidebarHeader />
      <SidebarContent>
        {items.map((item) => (
          <SidebarGroup key={item.id}>
            <SidebarGroupLabel>{item.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton
                    isActive={section === item.id}
                    onClick={() => setSection(item.id)}
                  >
                    {item.label}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
