import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export function WalletCard({ balance }: { balance: number }) {
  const { data: session } = useSession();

  const router = useRouter();

  const handleViewLedger = () => {
    if (session?.user?.isUser) {
      router.push("/merchant/wallet-management/wallet-history");
    } else if (session?.user?.isAdmin) {
      router.push("/admin/wallet-management/wallet-history");
    }
  };

  const handleLoadWallet = () => {
    if (session?.user?.isUser) {
      router.push("/merchant/wallet-management/topup-request");
    } else if (session?.user?.isAdmin) {
      router.push("/admin/wallet-management/topup-request");
    }
  };

  return (
    <Card className="h-full bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium">Main Wallet</CardTitle>
        <Wallet className="h-5 w-5 text-emerald-600" />
      </CardHeader>

      <CardContent className="flex flex-col justify-between flex-1">
        <div>
          <div className="text-3xl font-bold">
            ₹ {balance?.toFixed(2) ?? (0.0).toFixed(2)}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Instant wallet top-up using Cards / UPI / NetBanking
          </p>
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            variant="secondary"
            className="cursor-pointer"
            onClick={() => handleViewLedger()}
          >
            View Ledger
          </Button>
          <Button className="cursor-pointer" onClick={() => handleLoadWallet()}>
            Load Wallet
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
