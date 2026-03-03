"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandEmpty,
  CommandGroup,
} from "@/components/ui/command";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  topupWalletSchema,
  topupWalletValues,
} from "@/utils/schema/bankend/topupWallet.schema";
import { useFetchBankMater } from "@/utils/services/Frontend/business.service";
import { useCreateTopupRequest } from "@/utils/services/Frontend/topup.service";
import { toast } from "react-toastify";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";

export default function TopupRequestForm() {
  const router = useRouter();
  /* ───────── FORM SETUP ───────── */

  const form = useForm<topupWalletValues>({
    resolver: zodResolver(topupWalletSchema),
    defaultValues: {
      bankName: "",
      amount: 0,
      referenceNo: "",
      paymentDate: "",
      remark: "",
      paymentMode: "NEFT",
      paymentStatus: "PENDING", // ✅ set here instead
    },
  });

  /* ───────── BANK MASTER API ───────── */

  const { data: banksLists, isLoading: BankListIsLoading } =
    useFetchBankMater();

  /* ───────── CREATE TOPUP API ───────── */

  const { mutate: createTopup, isPending } = useCreateTopupRequest();

  /* ───────── SUBMIT ───────── */

  const onSubmit = (values: topupWalletValues) => {
    createTopup(values, {
      onSuccess(res) {
        toast.success(res?.message || "Topup request submitted");
        form.reset();
        router.push("/merchant/wallet-management/topup-request");
      },
      onError(error: any) {
        toast.error(error?.message || "Something went wrong");
      },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Topup Request</CardTitle>
        <CardDescription>Enter bank and payment details.</CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 rounded-xl border bg-card p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ───────── BANK NAME ───────── */}
              <FormField
                control={form.control}
                name="bankName"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Bank Name</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="justify-between"
                        >
                          {field.value || "Select bank"}
                          <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="p-0 w-full">
                        <Command>
                          <CommandInput placeholder="Search bank..." />
                          <CommandEmpty>No bank found.</CommandEmpty>
                          <CommandGroup>
                            {BankListIsLoading ? (
                              <p className="p-2 text-sm">Loading...</p>
                            ) : (
                              banksLists?.data?.bankDto?.map((bank: any) => (
                                <CommandItem
                                  key={bank._id}
                                  value={bank.bankName}
                                  onSelect={() =>
                                    form.setValue("bankName", bank.bankName)
                                  }
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value === bank.bankName
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {bank.bankName} ({bank.bankCode})
                                </CommandItem>
                              ))
                            )}
                          </CommandGroup>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ───────── AMOUNT ───────── */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ───────── PAYMENT MODE ───────── */}
              <FormField
                control={form.control}
                name="paymentMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Mode</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl className="w-full">
                        <SelectTrigger>
                          <SelectValue placeholder="Select payment mode" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="NEFT">NEFT</SelectItem>
                        <SelectItem value="RTGS">RTGS</SelectItem>
                        <SelectItem value="IMPS">IMPS</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ───────── REFERENCE NO ───────── */}
              <FormField
                control={form.control}
                name="referenceNo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Reference Number</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ───────── PAYMENT DATE ───────── */}
              <FormField
                control={form.control}
                name="paymentDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Date</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        max={new Date().toISOString().split("T")[0]}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* ───────── REMARK ───────── */}
              <FormField
                control={form.control}
                name="remark"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remark</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Separator />

            {/* ───────── SUBMIT BUTTON ───────── */}
            <Button type="submit" className="mt-2" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isPending ? "Submitting..." : "Submit Request"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
