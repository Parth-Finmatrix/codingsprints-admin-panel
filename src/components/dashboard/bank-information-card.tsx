"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BankInformationCard() {
  return (
    <Card className="w-full">
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between border-b pb-3">
        <CardTitle className="text-lg font-semibold">
          Bank Information
        </CardTitle>

        {/* Right side header info (optional) */}
        <span className="text-xs text-muted-foreground">Active Bank</span>
      </CardHeader>

      {/* Content */}
      <CardContent className="pt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Bank Name</span>
          <span className="font-medium">HDFC Bank</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Account Name</span>
          <span className="font-medium">Fimmatrix Pvt Ltd</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Account Number</span>
          <span className="font-medium tracking-wide">XXXXXXXX1234</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">IFSC Code</span>
          <span className="font-medium">HDFC0001234</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Branch Name</span>
          <span className="font-medium">Mumbai Main Branch</span>
        </div>
      </CardContent>
    </Card>
  );
}
