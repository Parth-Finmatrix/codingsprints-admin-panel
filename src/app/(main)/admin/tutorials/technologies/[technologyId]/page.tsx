import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import TechnologiesForm from "@/features/tutorials/technbologies/TechnologiesForm";
import TechnologyForm from "@/features/tutorials/technbologies/TechnologiesForm";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import UserTopupWalletForm from "@/features/wallet-management/topup-wallet/UserTopupWlalletForm";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const TechnologiesFormPage = async ({
  params,
}: {
  params: Promise<{ technologyId: string }>;
}) => {
  const { technologyId } = await params;

  const breadcrumbItems = [
    { label: "Dashboard", href: "/admin/tutorials/dashboard" },
    {
      label: "Technologies Lists",
      href: "/admin/tutorials/technologies",
    },
    {
      label: technologyId !== "new" ? "Update Technology" : "Create Technology",
    },
  ];

  return (
    <div>
      <PageContainer scrollable>
        <div className="flex flex-1 flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="">
              <BreadcrumbItems items={breadcrumbItems} />
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            <TechnologiesForm technologyId={technologyId} />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default TechnologiesFormPage;
