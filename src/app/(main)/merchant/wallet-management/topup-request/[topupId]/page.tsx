import { BreadcrumbItems } from "@/components/common/BreadcrumbItems";
import PageContainer from "@/components/common/page-container";
import { Button } from "@/components/ui/button";
import TopupWalletTable from "@/features/wallet-management/topup-wallet/AdminTopupWalletTable";
import UserTopupWalletTable from "@/features/wallet-management/topup-wallet/UserTopupWalletTable";
import UserTopupWalletForm from "@/features/wallet-management/topup-wallet/UserTopupWlalletForm";
import { Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

const TopupRequestFormPage = async ({
  params,
}: {
  params: Promise<{ topupId: string }>;
}) => {
  const { topupId } = await params;

  const breadcrumbItems = [
    { label: "Dashboard", href: "/merchant/dashboard" },
    {
      label: "Wallet Management",
      href: "/merchant/wallet-management/topup-request",
    },
    { label: "Create Topup Request" },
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

            <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-4">
              <Link href="/merchant/topup-management/new">
                <Button
                  variant="default"
                  size="sm"
                  className="text-xs sm:text-sm cursor-pointer"
                >
                  <Plus className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
                  Add Topup
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            <UserTopupWalletForm />
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

export default TopupRequestFormPage;
