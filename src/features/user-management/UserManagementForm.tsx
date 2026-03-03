"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { ChevronsUpDown, Check, EyeOff, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

import {
  BusinessFormCreateInput,
  businessFormCreateSchema,
  BusinessFormUpdateInput,
  businessFormUpdateSchema,
  businessPasswordUpdateSchema,
} from "@/utils/schema/business.schema";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { SessionTypes, UserSessionTypes } from "@/utils/types/auth";
import {
  bankTypes,
  BusinessCompanyTypes,
} from "@/utils/types/user-management.types";
import { useRouter } from "next/navigation";
import {
  useCreateCompany,
  useFetchBankMater,
  useFetchCompany,
  useUpdateCompany,
} from "@/utils/services/Frontend/business.service";

/* 🔹 Dummy Bank Master (replace with API call) */
const bankMaster = [
  { id: 1, name: "HDFC Bank Limited" },
  { id: 2, name: "ICICI Bank" },
  { id: 3, name: "Axis Bank" },
];

export function UserManagementForm({ userId }: { userId?: string }) {
  console.log("userId =>", userId);

  const router = useRouter();

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const [userData, setUserData] = useState<BusinessCompanyTypes | null>(null);
  const { mutate: CompanyMutate } = useCreateCompany();

  const {
    data: banksLists,
    isError: isErrorBankList,
    error: BanksListError,
    isLoading: BankListIsLoading,
  } = useFetchBankMater();
  const { data: companyDatails, isLoading: fetchCompanyIsLoading } =
    useFetchCompany(userId || "");
  const { mutate: updateCompanyMutate } = useUpdateCompany(userId || "");

  const defaultValues = {
    businessName: companyDatails?.data?.businessDto?.businessName ?? "",
    email: companyDatails?.data?.businessDto?.email ?? "",
    contactNo: companyDatails?.data?.businessDto?.contactNo ?? "",
    GSTno: companyDatails?.data?.businessDto?.GSTno ?? "",
    PANno: companyDatails?.data?.businessDto?.PANno ?? "",
    address: companyDatails?.data?.businessDto?.address ?? "",
    bankName: companyDatails?.data?.businessDto?.bankName ?? "",
    branchName: companyDatails?.data?.businessDto?.branchName ?? "",
    accountNo: companyDatails?.data?.businessDto?.accountNo ?? "",
    IFSCno: companyDatails?.data?.businessDto?.IFSCno ?? "",
    contactPersonName:
      companyDatails?.data?.businessDto?.contactPersonName ?? "",
    status: companyDatails?.data?.businessDto?.userStatus ?? true,
    password: "",
    confirmPassword: "",
  };

  useEffect(() => {
    if (companyDatails?.data?.businessDto && userId !== "new") {
      form.reset(defaultValues);
    }
  }, [companyDatails, userId]);

  const form = useForm<BusinessFormCreateInput | BusinessFormUpdateInput>({
    resolver: zodResolver(
      userId === "new" ? businessFormCreateSchema : businessFormUpdateSchema,
    ),
    defaultValues,
  });

  //   useEffect(() => {
  //     if (userData) {
  //       form.reset({

  //       });
  //     }
  //   }, [userData, form]);

  function handleCreate(values: BusinessFormCreateInput) {
    const details = {
      businessName: values.businessName,
      contactPersonName: values.contactPersonName,
      email: values.email,
      contactNo: values.contactNo,
      GSTno: values.GSTno,
      PANno: values.PANno,
      bankName: values.bankName,
      accountNo: values.accountNo,
      branchName: values.branchName,
      IFSCno: values.IFSCno,
      address: values.address,
      password: values.password, // ✅ safe
      status: values.status,
    };

    CompanyMutate(details, {
      onSuccess: (response) => {
        console.log("create data response =>", response);
        toast.success(response.message);
        router.push("/admin/user-management");
      },
      onError(error, variables, onMutateResult, context) {
        console.log(`error =>`, error);
        toast.error(error.message);
      },
    });
  }

  function handleUpdate(values: BusinessFormUpdateInput) {
    console.log("update =>", values);
    // const queryClient = useQueryClient();
    const details = {
      businessName: values.businessName,
      contactPersonName: values.contactPersonName,
      email: values.email,
      contactNo: values.contactNo,
      GSTno: values.GSTno,
      PANno: values.PANno,
      bankName: values.bankName,
      accountNo: values.accountNo,
      branchName: values.branchName,
      IFSCno: values.IFSCno,
      address: values.address,
      status: values.status,
    };

    updateCompanyMutate(details, {
      onSuccess: (response) => {
        console.log("update data response =>", response);
        toast.success(response.message);
        router.push("/admin/user-management");
      },
      onError(error, variables, onMutateResult, context) {
        console.log(`error =>`, error);
        toast.error(error.message);
      },
    });
  }

  function onSubmit(values: BusinessFormCreateInput | BusinessFormUpdateInput) {
    console.log("FORM DATA 👉", values);

    try {
      if (userId === "new") {
        handleCreate(values as BusinessFormCreateInput);
      } else {
        handleUpdate(values as BusinessFormUpdateInput);
      }
    } catch (error: any) {
      toast.error(error);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {userId === "new" ? "Create User" : "Update User"}
        </CardTitle>
        <CardDescription>
          Enter company, bank and personal details.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 rounded-xl border bg-card p-6"
          >
            {/* ───────────────── COMPANY DETAILS ───────────────── */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Company Details</h3>
                <p className="text-sm text-muted-foreground">
                  Basic business and tax related information
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="businessName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Name</FormLabel>
                      <FormControl>
                        <Input placeholder="TechNova Pvt Ltd" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Number</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="GSTno"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>GST Number</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="PANno"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>PAN Number</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* ───────────────── BANK DETAILS ───────────────── */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Bank Details</h3>
                <p className="text-sm text-muted-foreground">
                  Bank account information for settlements
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 🔹 Searchable Bank Dropdown */}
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
                        <PopoverContent className="p-0">
                          <Command>
                            <CommandInput placeholder="Search bank..." />
                            <CommandEmpty>No bank found.</CommandEmpty>
                            <CommandGroup>
                              {/* {bankMaster.map((bank) => (
                                <CommandItem
                                  key={bank.id}
                                  value={bank.name}
                                  onSelect={() =>
                                    form.setValue("bankName", bank.name)
                                  }
                                >
                                  <Check
                                    className={cn(
                                      "mr-2 h-4 w-4",
                                      field.value === bank.name
                                        ? "opacity-100"
                                        : "opacity-0",
                                    )}
                                  />
                                  {bank.name}
                                </CommandItem>
                              ))} */}

                              {BankListIsLoading ? (
                                <h1>Loading...</h1>
                              ) : (
                                banksLists?.data?.bankDto?.map(
                                  (bank: bankTypes) => {
                                    return (
                                      <CommandItem
                                        key={bank._id}
                                        value={`${bank.bankName}`}
                                        onSelect={() =>
                                          form.setValue(
                                            "bankName",
                                            bank?.bankName,
                                          )
                                        }
                                      >
                                        <Check
                                          className={cn(
                                            "mr-2 h-4 w-4",
                                            field.value === bank?.bankName
                                              ? "opacity-100"
                                              : "opacity-0",
                                          )}
                                        />
                                        {`${bank?.bankName} (${bank?.bankCode})`}
                                      </CommandItem>
                                    );
                                  },
                                )
                              )}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="branchName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="accountNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Account Number</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="IFSCno"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>IFSC Code</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* ───────────────── PERSONAL DETAILS ───────────────── */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold">Personal Details</h3>
                <p className="text-sm text-muted-foreground">
                  Login and account status information
                </p>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="contactPersonName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Person Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {userId === "new" && (
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showPassword ? "text" : "password"}
                              {...field}
                              className="pr-10"
                            />

                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {userId === "new" && (
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showConfirmPassword ? "text" : "password"}
                              {...field}
                              className="pr-10"
                            />

                            <button
                              type="button"
                              onClick={() =>
                                setShowConfirmPassword((prev) => !prev)
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              aria-label={
                                showConfirmPassword
                                  ? "Hide password"
                                  : "Show password"
                              }
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                      <FormLabel>Status</FormLabel>
                      <p className="text-sm text-muted-foreground">
                        Enable or disable user
                      </p>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit">
                {userId === "new" ? "Create User" : "Update User"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
