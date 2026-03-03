import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import CategoriesTable from "@/features/tutorials/categories/CategoriesTable";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const CategoriesDetailsPage = () => {
  const breadcrumbItems = [
    { label: "Dashboard", href: "/admin/tutorials/dashboard" },
    { label: "Categories Lists" },
  ];

  return (
    <div>
      <PageContainer scrollable>
        <div className="flex flex-1 flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="">
              <BreadcrumbItems items={breadcrumbItems} />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-4">
              <Link href="/admin/tutorials/categories/new">
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs sm:text-sm cursor-pointer"
                >
                  <Plus className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
                  Add Category
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            {/* <UserTopupWalletTable /> */}
            <CategoriesTable />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default CategoriesDetailsPage;
