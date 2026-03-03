import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Menu,
  LogOut,
  User,
  Settings,
  LayoutDashboard,
  Briefcase,
  Building2,
  Landmark,
  ArrowLeftRight,
  FileText,
  Wallet,
  Percent,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { DropdownItem } from "./components/NavDropdownItem";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { AvatarDropdown } from "./components/AvatarDropdown";
import { MobileLink } from "./components/NavMobileLink";
import { MobileSection } from "./components/NavMobileSection";

const AdminNavbar = () => {
  return (
    <div className="mx-auto  px-4">
      {/* MAIN GRID */}
      <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center">
        {/* LEFT: LOGO */}
        <Link href="/" className="text-lg font-bold mt-1">
          <Image
            src="/images/logo3.png"
            alt="FinMatrix Logo"
            width={170}
            height={100}
            priority
          />
        </Link>

        {/* CENTER: NAVIGATION */}
        <div className="hidden w-full md:flex justify-center ">
          <NavigationMenu>
            <NavigationMenuList className="gap-3">
              <Link
                href="/admin/dashboard"
                className="flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="gap-2">
                  <Briefcase size={16} />
                  Tutorial Mangament
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] grid-cols-1 gap-2 p-4">
                    <DropdownItem
                      href="/admin/tutorials/categories"
                      icon={<User />}
                      title="Categories"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                    <DropdownItem
                      href="/admin/tutorials/technologies"
                      icon={<User />}
                      title="Technology"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                    <DropdownItem
                      href="/admin/tutorials/sections"
                      icon={<User />}
                      title="Sections"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                    <DropdownItem
                      href="/admin/tutorials/topics"
                      icon={<User />}
                      title="Topics"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {/* <NavigationMenuItem>
                <NavigationMenuTrigger className="gap-2">
                  <Briefcase size={16} />
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] grid-cols-1 gap-2 p-4">
                    <DropdownItem
                      href="/services/personal"
                      icon={<User />}
                      title="Personal Services"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                    <DropdownItem
                      href="/services/company"
                      icon={<Building2 />}
                      title="Company Services"
                      desc="Business onboarding & APIs"
                    />
                    <DropdownItem
                      href="/services/financial"
                      icon={<Landmark />}
                      title="Financial Services"
                      desc="Banking & payment solutions"
                    />
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="gap-2">
                  <ArrowLeftRight size={16} />
                  Transactions
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] grid-cols-1 gap-2 p-4">
                    <DropdownItem
                      href="/transactions/wallet-ledger"
                      icon={<Wallet />}
                      title="Wallet Ledger"
                      desc="Credits, debits & balance history"
                    />
                    <DropdownItem
                      href="/transactions/verification-report"
                      icon={<FileText />}
                      title="Verification Report"
                      desc="KYC & service verification logs"
                    />
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <Link
                href="/commission"
                className="flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                <Percent size={16} />
                View Commission
              </Link> */}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* RIGHT: USER */}
        <div className="flex items-center gap-3 justify-end">
          <ThemeToggle />
          <AvatarDropdown />

          {/* MOBILE MENU */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger>
                <Menu />
              </SheetTrigger>

              <SheetContent side="right" className="space-y-4">
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
                </SheetHeader>
                <MobileLink href="/dashboard" icon={<LayoutDashboard />}>
                  Dashboard
                </MobileLink>

                <MobileSection title="Tutorial Management">
                  <MobileLink
                    href="/admin/tutorials/categories"
                    icon={<User />}
                  >
                    Categories
                  </MobileLink>
                  <MobileLink
                    href="/admin/tutorials/technologies"
                    icon={<User />}
                  >
                    Technologies
                  </MobileLink>
                  <MobileLink
                    href="/admin/tutorials/sections"
                    icon={<Building2 />}
                  >
                    Sections
                  </MobileLink>
                  <MobileLink
                    href="/admin/tutorials/topics"
                    icon={<Landmark />}
                  >
                    Topics
                  </MobileLink>
                </MobileSection>

                {/* <MobileSection title="Transactions">
                  <MobileLink
                    href="/transactions/wallet-ledger"
                    icon={<Wallet />}
                  >
                    Wallet Ledger
                  </MobileLink>
                  <MobileLink
                    href="/transactions/verification-report"
                    icon={<FileText />}
                  >
                    Verification Report
                  </MobileLink>
                </MobileSection>

                <MobileLink href="/commission" icon={<Percent />}>
                  View Commission
                </MobileLink> */}
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
