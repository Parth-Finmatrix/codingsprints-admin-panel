import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import TopicsForm from "@/features/tutorials/topics/TopicsForm";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import UserTopupWalletForm from "@/features/wallet-management/topup-wallet/UserTopupWlalletForm";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopicsFormPage = async ({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) => {
  const { topicId } = await params;

  const breadcrumbItems = [
    { label: "Dashboard", href: "/admin/tutorials/dashboard" },
    {
      label: "Topics Lists",
      href: "/admin/tutorials/topics",
    },
    { label: topicId !== "new" ? "Update Topic" : "Create Topic" },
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
            <TopicsForm topicId={topicId} />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default TopicsFormPage;
