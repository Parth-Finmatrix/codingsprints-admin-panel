"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

import {
  useCreateSections,
  useGetSingleSections,
  useUpdateSections,
} from "@/utils/services/tutorials-services/sections.service";
import { useGetAllTechnologiesWithoutPage } from "@/utils/services/tutorials-services/technologies.service";
import { getAxiosErrorMessage } from "@/utils/auth/getAxiosErrorMessage";
import {
  SectionFormSchema,
  SectionFormValues,
} from "@/utils/schema/section.schema";
import { ImageUpload } from "@/components/common/image-upload";

interface SectionsFormProps {
  sectionId?: string;
}

export default function SectionsForm({ sectionId }: SectionsFormProps) {
  const router = useRouter();
  const isEditMode = sectionId !== "new";

  /* ───────── API ───────── */
  const { mutate: createSection, isPending: creating } = useCreateSections();
  const { mutate: updateSection, isPending: updating } = useUpdateSections(
    sectionId || "",
  );
  const { data: initialData, isLoading } = useGetSingleSections(
    sectionId || "",
  );
  const { data: technologiesData, isLoading: techLoading } =
    useGetAllTechnologiesWithoutPage();

  const isSubmitting = creating || updating;

  /* ───────── FORM ───────── */
  const form = useForm<SectionFormValues>({
    resolver: zodResolver(SectionFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      technology: "",
      imageUrl: undefined,
    },
  });

  /* ───────── PREFILL (EDIT MODE) ───────── */
  useEffect(() => {
    if (!isEditMode || !initialData?.data?.sectionDto) return;

    const s = initialData?.data?.sectionDto;

    form.reset({
      title: s?.title,
      slug: s?.slug,
      technology: s?.technologyId,
      imageUrl: s?.imageUrl
        ? {
            url: s?.imageUrl?.url,
            fileKey: s?.imageUrl?.fileKey,
            uploadId: s?.imageUrl?.uploadId,
          }
        : undefined,
    });
  }, [isEditMode, initialData, form]);

  /* ───────── AUTO SLUG (CREATE ONLY) ───────── */
  const title = form.watch("title");
  useEffect(() => {
    if (!title) return;

    form.setValue("slug", title.toLowerCase().trim().replace(/\s+/g, "-"), {
      shouldValidate: true,
    });
  }, [title, form]);

  /* ───────── SUBMIT ───────── */
  const onSubmit = (values: SectionFormValues) => {
    const action = isEditMode ? updateSection : createSection;

    action(values, {
      onSuccess(res) {
        toast.success(res.message);
        router.push("/admin/tutorials/sections");
      },
      onError(err) {
        toast.error(getAxiosErrorMessage(err));
      },
    });
  };

  /* ───────── UI ───────── */
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">
          {isEditMode ? "Update Section" : "Create Section"}
        </CardTitle>
        <CardDescription>
          Organize sections under specific technologies.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isEditMode && isLoading ? (
          <div className="flex justify-center py-12">
            <Spinner className="size-8" />
          </div>
        ) : (
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-8 rounded-xl border bg-card p-6"
            >
              {/* ───────── BASIC INFO ───────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="title"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Section Title</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Introduction, Basics, Advanced..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="slug"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slug</FormLabel>
                      <FormControl>
                        <Input placeholder="react-basics" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

              {/* ───────── TECHNOLOGY RELATION ───────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="technology"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Technology</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              role="combobox"
                              className={cn(
                                "justify-between",
                                !field.value && "text-muted-foreground",
                              )}
                            >
                              {field.value
                                ? technologiesData?.data?.technologyDto?.find(
                                    (t: any) => t._id === field.value,
                                  )?.title
                                : "Select technology"}
                              <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>

                        <PopoverContent className="w-72 p-0">
                          <Command>
                            <CommandInput placeholder="Search technology..." />
                            <CommandEmpty>No technology found.</CommandEmpty>
                            <CommandGroup>
                              {techLoading ? (
                                <div className="p-3">
                                  <Spinner className="size-4" />
                                </div>
                              ) : (
                                technologiesData?.data?.technologyDto?.map(
                                  (tech: any) => (
                                    <CommandItem
                                      key={tech._id}
                                      onSelect={() => field.onChange(tech._id)}
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === tech._id
                                            ? "opacity-100"
                                            : "opacity-0",
                                        )}
                                      />
                                      {tech.title}
                                    </CommandItem>
                                  ),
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
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category Image</FormLabel>
                      <FormControl>
                        <ImageUpload
                          value={field.value}
                          onChange={field.onChange}
                          disabled={isSubmitting}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* ───────── ACTIONS ───────── */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isEditMode
                    ? isSubmitting
                      ? "Updating..."
                      : "Update Section"
                    : isSubmitting
                      ? "Creating..."
                      : "Create Section"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
