import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import SectionsForm from "@/features/tutorials/sections/SectionsForm";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import UserTopupWalletForm from "@/features/wallet-management/topup-wallet/UserTopupWlalletForm";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const SectionsFormPage = async ({
  params,
}: {
  params: Promise<{ sectionId: string }>;
}) => {
  const { sectionId } = await params;

  const breadcrumbItems = [
    { label: "Dashboard", href: "/admin/tutorials/dashboard" },
    {
      label: "Sections Lists",
      href: "/admin/tutorials/sections",
    },
    { label: sectionId !== "new" ? "Update Sections" : "Create Sections" },
  ];

  return (
    <div>
      <PageContainer scrollable>
        <div className="flex flex-1 flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="">
              {/* <Heading title='Funds' description='Manage Funds' /> */}
              <BreadcrumbItems items={breadcrumbItems} />
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            <SectionsForm sectionId={sectionId} />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default SectionsFormPage;
