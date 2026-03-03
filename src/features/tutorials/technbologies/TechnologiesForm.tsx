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
import { Textarea } from "@/components/ui/textarea";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { Spinner } from "@/components/ui/spinner";

import {
  useCreateTechnologies,
  useGetSingleTechnologies,
  useUpdateTechnologies,
} from "@/utils/services/tutorials-services/technologies.service";
import { useGetAllCategoriesWithoutPage } from "@/utils/services/tutorials-services/categories.service";
import { getAxiosErrorMessage } from "@/utils/auth/getAxiosErrorMessage";
import {
  TechnologyFormSchema,
  TechnologyFormValues,
} from "@/utils/schema/technology.schema";
import { ImageUpload } from "@/components/common/image-upload";

interface TechnologyFormProps {
  technologyId?: string;
}

export default function TechnologiesForm({
  technologyId,
}: TechnologyFormProps) {
  const router = useRouter();
  const isEditMode = technologyId !== "new";

  /* ───────── API HOOKS ───────── */
  const { mutate: createTechnology, isPending: creating } =
    useCreateTechnologies();

  const { data: initialData, isLoading } = useGetSingleTechnologies(
    technologyId || "",
  );

  const { mutate: updateTechnology, isPending: updating } =
    useUpdateTechnologies(technologyId || "");

  const { data: categoriesData } = useGetAllCategoriesWithoutPage();

  const isSubmitting = creating || updating;

  /* ───────── FORM SETUP ───────── */
  const form = useForm<TechnologyFormValues>({
    resolver: zodResolver(TechnologyFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      content: "",
      type: "tutorial",
      category: "",
      imageUrl: undefined,
    },
  });

  /* ───────── PREFILL (EDIT MODE) ───────── */
  useEffect(() => {
    if (!isEditMode || !initialData?.data?.technologyDto) return;

    const t = initialData?.data?.technologyDto;

    form.reset({
      title: t.title,
      slug: t.slug,
      description: t.description,
      content: t.content,
      type: t.type,
      category: t.categoryId,
      imageUrl: t?.imageUrl
        ? {
            url: t?.imageUrl?.url,
            fileKey: t?.imageUrl?.fileKey,
            uploadId: t?.imageUrl.uploadId,
          }
        : undefined,
    });
  }, [isEditMode, initialData, form]);

  /* ───────── AUTO SLUG (CREATE ONLY) ───────── */
  const title = form.watch("title");
  useEffect(() => {
    if (!title || isEditMode) return;

    form.setValue("slug", title.toLowerCase().trim().replace(/\s+/g, "-"), {
      shouldValidate: true,
    });
  }, [title, isEditMode, form]);

  /* ───────── SUBMIT ───────── */
  const onSubmit = (values: TechnologyFormValues) => {
    const action = isEditMode ? updateTechnology : createTechnology;

    console.log("onsubmoit ->", values);

    action(values, {
      onSuccess(res) {
        toast.success(res.message);
        router.push("/admin/tutorials/technologies");
      },
      onError(err) {
        toast.error(getAxiosErrorMessage(err));
      },
    });
  };

  /* ───────── UI ───────── */
  return (
    // <div className="mx-auto max-w-6xl px-4 py-10">
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">
          {isEditMode ? "Update Technology" : "Create Technology"}
        </CardTitle>
        <CardDescription>
          Manage technologies, categories, and tutorial content.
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
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="React, Node.js..." {...field} />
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
                        <Input placeholder="react, node-js..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="description"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Short Description</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={3}
                          placeholder="Brief overview of this technology..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Technology Image</FormLabel>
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

              <Separator />

              {/* ───────── CONTENT ───────── */}
              <FormField
                name="content"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content</FormLabel>
                    <FormControl>
                      <div className="rounded-md border">
                        <SimpleEditor
                          value={field.value}
                          onChange={field.onChange}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              {/* ───────── META ───────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="type"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Technology Type</FormLabel>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <FormControl className="w-full">
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tutorial">Tutorial</SelectItem>
                          <SelectItem value="course">Course</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="category"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Category</FormLabel>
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
                                ? categoriesData?.data?.categoryDto?.find(
                                    (c: any) => c._id === field.value,
                                  )?.title
                                : "Select category"}
                              <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-72 p-0">
                          <Command>
                            <CommandInput placeholder="Search category..." />
                            <CommandEmpty>No category found.</CommandEmpty>
                            <CommandGroup>
                              {categoriesData?.data?.categoryDto?.map(
                                (cat: any) => (
                                  <CommandItem
                                    key={cat._id}
                                    onSelect={() => field.onChange(cat._id)}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        field.value === cat._id
                                          ? "opacity-100"
                                          : "opacity-0",
                                      )}
                                    />
                                    {cat.title}
                                  </CommandItem>
                                ),
                              )}
                            </CommandGroup>
                          </Command>
                        </PopoverContent>
                      </Popover>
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
                      : "Update Technology"
                    : isSubmitting
                      ? "Creating..."
                      : "Create Technology"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
    // </div>
  );
}
