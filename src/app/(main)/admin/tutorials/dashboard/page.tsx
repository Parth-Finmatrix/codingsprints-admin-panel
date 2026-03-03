import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import React from "react";

const DashboardPage = () => {
  const breadcrumbItems = [
    // { label: "Dashboard", href: "/merchant/dashboard" },
    { label: "Dashboard" },
  ];

  return (
    <PageContainer scrollable>
      <div className="flex flex-1 flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div className="">
            <BreadcrumbItems items={breadcrumbItems} />
          </div>
        </div>
        <div className="flex flex-1 flex-col">
          {/* <UserWalletHistoryTable /> */}
        </div>
      </div>
    </PageContainer>
  );
};

export default DashboardPage;
