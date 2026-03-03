import React from "react";
import Link from "next/link";
import {
  Menu,
  User,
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
import { DropdownItem } from "@/features/navigation/components/NavDropdownItem";
import { AvatarDropdown } from "@/features/navigation/components/AvatarDropdown";
import { MobileLink } from "@/features/navigation/components/NavMobileLink";
import { MobileSection } from "@/features/navigation/components/NavMobileSection";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ThemeToggle } from "@/components/common/theme-toggle";

const UserNavbar = () => {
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
                href="/merchant/dashboard"
                className="flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="gap-2">
                  <Briefcase size={16} />
                  Wallet Mangament
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[420px] grid-cols-1 gap-2 p-4">
                    <DropdownItem
                      href="/merchant/wallet-management/topup-request"
                      icon={<User />}
                      title="Topup Request"
                      desc="AEPS, BBPS, Recharge & more"
                    />
                    <DropdownItem
                      href="/merchant/wallet-management/wallet-history"
                      icon={<Building2 />}
                      title="Wallet History"
                      desc="Business onboarding & APIs"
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

                <MobileSection title="Services">
                  <MobileLink href="/services/personal" icon={<User />}>
                    Personal Services
                  </MobileLink>
                  <MobileLink href="/services/company" icon={<Building2 />}>
                    Company Services
                  </MobileLink>
                  <MobileLink href="/services/financial" icon={<Landmark />}>
                    Financial Services
                  </MobileLink>
                </MobileSection>

                <MobileSection title="Transactions">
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
                </MobileLink>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserNavbar;
