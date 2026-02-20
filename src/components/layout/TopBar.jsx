"use client";

import Link from "next/link";
import {
  Navbar,
  Dropdown,
  DropdownHeader,
  DropdownItem,
  DropdownDivider,
  Avatar,
} from "flowbite-react";

export default function TopBar() {
  return (
    <Navbar fluid className="border-b bg-white">
      <Link href="/dashboard" className="text-xl font-semibold">
        Admin Dashboard
      </Link>

      <Dropdown inline label={<Avatar rounded alt="User" />}>
        <DropdownHeader>
          <span className="block text-sm">Keang JS</span>
          <span className="block truncate text-sm font-medium">
            keang@email.com
          </span>
        </DropdownHeader>

        <DropdownItem as={Link} href="/profile">
          Profile
        </DropdownItem>

        <DropdownItem>Settings</DropdownItem>
        <DropdownDivider />
        <DropdownItem>Logout</DropdownItem>
      </Dropdown>
    </Navbar>
  );
}