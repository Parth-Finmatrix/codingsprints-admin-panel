import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import UserWalletHistoryTable from "@/features/wallet-management/wallet-history/UserWalletHistoryTable";
import React from "react";

const WalletHistoryPage = () => {
  const breadcrumbItems = [
    { label: "Dashboard", href: "/merchant/dashboard" },
    { label: "Wallet Management" },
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
            <UserWalletHistoryTable />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default WalletHistoryPage;
