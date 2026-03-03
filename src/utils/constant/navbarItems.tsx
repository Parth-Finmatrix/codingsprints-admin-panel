import {
  ArrowLeftRight,
  Briefcase,
  Building2,
  FileText,
  Landmark,
  LayoutDashboard,
  Percent,
  User,
  Wallet,
} from "lucide-react";
import { Role } from "./common-constant";

export const NAV_ITEMS = {
  [Role.ADMIN]: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: <LayoutDashboard size={16} />,
      items: [],
    },
    {
      title: "User Management",
      url: "/admin/user-management",
      icon: <LayoutDashboard size={16} />,
      items: [],
    },
    {
      title: "Services",
      url: "",
      icon: <Briefcase size={16} />,
      items: [
        {
          title: "Personal Services",
          url: "/services/personal",
          description: "AEPS, BBPS, Recharge & more",
          icon: <User />,
        },
        {
          title: "Company Services",
          url: "/services/company",
          description: "Business onboarding & APIs",
          icon: <Building2 />,
        },
        {
          title: "Financial Services",
          url: "/services/financial",
          description: "Banking & payment solutions",
          icon: <Landmark />,
        },
      ],
    },
    {
      title: "Transactions",
      url: "",
      icon: <ArrowLeftRight size={16} />,
      items: [
        {
          title: "Wallet Ledger",
          url: "/transactions/wallet-ledger",
          description: "Credits, debits & balance history",
          icon: <Wallet />,
        },
        {
          title: "Verification Report",
          url: "/transactions/verification-report",
          description: "KYC & service verification logs",
          icon: <FileText />,
        },
      ],
    },
    {
      title: "View Commission",
      url: "/commissio",
      icon: <Percent size={16} />,
      items: [],
    },
  ],

  [Role.USER]: [
    {
      title: "Dashboard",
      url: "/admin/dashboard",
      icon: <LayoutDashboard size={16} />,
      items: [],
    },
    {
      title: "Services",
      url: "",
      icon: <Briefcase size={16} />,
      items: [
        {
          title: "Personal Services",
          url: "/services/personal",
          description: "AEPS, BBPS, Recharge & more",
          icon: <User />,
        },
        {
          title: "Company Services",
          url: "/services/company",
          description: "Business onboarding & APIs",
          icon: <Building2 />,
        },
        {
          title: "Financial Services",
          url: "/services/financial",
          description: "Banking & payment solutions",
          icon: <Landmark />,
        },
      ],
    },
    {
      title: "Transactions",
      url: "",
      icon: <ArrowLeftRight size={16} />,
      items: [
        {
          title: "Wallet Ledger",
          url: "/transactions/wallet-ledger",
          description: "Credits, debits & balance history",
          icon: <Wallet />,
        },
        {
          title: "Verification Report",
          url: "/transactions/verification-report",
          description: "KYC & service verification logs",
          icon: <FileText />,
        },
      ],
    },
    {
      title: "View Commission",
      url: "/commissio",
      icon: <Percent size={16} />,
      items: [],
    },
  ],
};
