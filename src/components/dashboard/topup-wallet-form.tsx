"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  TopupWalletFormValues,
  TopupWalletSchema,
} from "@/utils/schema/topup-wallet-form.schema";

export function TopupWalletForm() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<TopupWalletFormValues>({
    resolver: zodResolver(TopupWalletSchema),
    defaultValues: {
      bank: "",
      refNo: "",
      amount: undefined,
      payDate: "",
      paymentMode: "",
      remark: "",
    },
  });

  function onSubmit(values: TopupWalletFormValues) {
    console.log("Topup Wallet Data:", values);
  }

  return (
    <Card className="max-w-4xl card">
      <CardHeader>
        <CardTitle className="text-xl font-semibold border-b pb-2">
          Topup Wallet
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Select Bank */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Select Bank</label>
            <Select onValueChange={(v) => setValue("bank", v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Bank" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hdfc">HDFC Bank</SelectItem>
                <SelectItem value="icici">ICICI Bank</SelectItem>
                <SelectItem value="sbi">State Bank of India</SelectItem>
              </SelectContent>
            </Select>
            {errors.bank && (
              <p className="text-sm text-destructive">{errors.bank.message}</p>
            )}
          </div>

          {/* Ref No */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Ref No</label>
            <Input placeholder="Enter Refno" {...register("refNo")} />
            {errors.refNo && (
              <p className="text-sm text-destructive">{errors.refNo.message}</p>
            )}
          </div>

          {/* Amount */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Amount</label>
            <Input
              type="number"
              placeholder="Enter Amount"
              {...register("amount", { valueAsNumber: true })}
            />
            {errors.amount && (
              <p className="text-sm text-destructive">
                {errors.amount.message}
              </p>
            )}
          </div>

          {/* Pay Date */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Pay Date</label>
            <Input type="date" {...register("payDate")} />
            {errors.payDate && (
              <p className="text-sm text-destructive">
                {errors.payDate.message}
              </p>
            )}
          </div>

          {/* Payment Mode */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Payment Mode</label>
            <Select onValueChange={(v) => setValue("paymentMode", v)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="upi">UPI</SelectItem>
                <SelectItem value="neft">NEFT</SelectItem>
                <SelectItem value="rtgs">RTGS</SelectItem>
              </SelectContent>
            </Select>
            {errors.paymentMode && (
              <p className="text-sm text-destructive">
                {errors.paymentMode.message}
              </p>
            )}
          </div>

          {/* Pay Slip */}
          <div className="space-y-2 w-full">
            <label className="text-sm font-medium">Pay Slip (Optional)</label>
            <Input
              type="file"
              onChange={(e) => setValue("paySlip", e.target.files?.[0])}
            />
          </div>

          {/* Remark */}
          <div className="space-y-2 w-full md:col-span-2">
            <label className="text-sm font-medium">Remark</label>
            <Textarea
              placeholder="Enter Remark"
              className="min-h-[90px]"
              {...register("remark")}
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            <Button type="submit" className="px-8">
              Transfer
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
