import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import CategoriesForm from "@/features/tutorials/categories/CategoriesForm";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import UserTopupWalletForm from "@/features/wallet-management/topup-wallet/UserTopupWlalletForm";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const CategoriesFormPage = async ({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) => {
  const { categoryId } = await params;

  const breadcrumbItems = [
    { label: "Dashboard", href: "/admin/tutorials/dashboard" },
    {
      label: "Categories Lists",
      href: "/admin/tutorials/categories",
    },
    { label: categoryId !== "new" ? "Update Category" : "Create Category" },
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
            <CategoriesForm categoryId={categoryId} />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default CategoriesFormPage;
