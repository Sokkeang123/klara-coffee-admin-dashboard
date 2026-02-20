"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarItems,
  SidebarItemGroup,
  SidebarItem,
} from "flowbite-react";
import { dashboardMenu } from "../../lib/menu";

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar aria-label="Sidebar" className="h-full">
      <SidebarItems>
        <SidebarItemGroup>
          {dashboardMenu.map((item) => (
            <SidebarItem
              key={item.href}
              as={Link}
              href={item.href}
              active={pathname === item.href}
            >
              {item.label}
            </SidebarItem>
          ))}
        </SidebarItemGroup>
      </SidebarItems>
    </Sidebar>
  );
}