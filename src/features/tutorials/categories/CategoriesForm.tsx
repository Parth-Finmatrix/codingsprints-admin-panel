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
import { Loader2 } from "lucide-react";

import {
  useCreateCategories,
  useGetSingleCategories,
  useUpdateCategoriesMutate,
} from "@/utils/services/tutorials-services/categories.service";

import { getAxiosErrorMessage } from "@/utils/auth/getAxiosErrorMessage";
import {
  CategoryFormSchema,
  CategoryFormValues,
} from "@/utils/schema/category.schema";
import { ImageUpload } from "@/components/common/image-upload";

interface CategoryFormProps {
  categoryId?: string;
}

export default function CategoriesForm({ categoryId }: CategoryFormProps) {
  const router = useRouter();

  const isEditMode = categoryId !== "new";

  /* ───────── API HOOKS ───────── */
  const { mutate: createCategory, isPending: creating } = useCreateCategories();

  const { data: initialData, isLoading } = useGetSingleCategories(
    categoryId || "",
  );

  console.log("initialData =>", initialData);

  const { mutate: updateCategory, isPending: updating } =
    useUpdateCategoriesMutate(categoryId || "");

  const isSubmitting = creating || updating;

  /* ───────── FORM SETUP ───────── */
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(CategoryFormSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      imageUrl: undefined, // ✅ backend-safe
    },
  });

  /* ───────── PREFILL (EDIT MODE) ───────── */
  useEffect(() => {
    if (!isEditMode || !initialData) return;

    // const { title, slug, description } = initialData?.data?.categoryDto;

    form.reset({
      title: initialData.data?.categoryDto?.title ?? "",
      description: initialData.data?.categoryDto?.description ?? "",
      slug: initialData.data?.categoryDto?.slug ?? "",
      imageUrl: initialData?.data.categoryDto?.imageUrl
        ? {
            url: initialData?.data?.categoryDto?.imageUrl?.url,
            fileKey: initialData?.data?.categoryDto?.imageUrl?.fileKey,
            uploadId: initialData?.data?.categoryDto?.imageUrl?.uploadId,
          }
        : undefined,
    });
  }, [initialData, form, categoryId]);

  /* ───────── AUTO SLUG ───────── */
  const title = form.watch("title");
  useEffect(() => {
    if (!title || isEditMode) return;

    form.setValue("slug", title.toLowerCase().trim().replace(/\s+/g, "-"), {
      shouldValidate: true,
    });
  }, [title, isEditMode, form]);

  /* ───────── SUBMIT ───────── */
  const onSubmit = (values: CategoryFormValues) => {
    // if (isEditMode) {
    //   updateCategory(values as CategoryFormValues, {
    //     onSuccess(res) {
    //       toast.success(res.message);
    //       router.push("/admin/tutorials/categories");
    //     },
    //     onError(err) {
    //       toast.error(getAxiosErrorMessage(err));
    //     },
    //   });
    // } else {
    //   createCategory(values as CategoryFormValues, {
    //     onSuccess(res) {
    //       toast.success(res.message);
    //       router.push("/admin/tutorials/categories");
    //     },
    //     onError(err) {
    //       toast.error(getAxiosErrorMessage(err));
    //     },
    //   });
    // }

    const action = isEditMode ? updateCategory : createCategory;

    action(values, {
      onSuccess(res) {
        toast.success(res.message);
        form.reset();
        router.push("/admin/tutorials/categories");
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
          {isEditMode ? "Update Category" : "Create Category"}
        </CardTitle>
        <CardDescription>
          Categories help organize tutorials and technologies across the
          platform.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {isEditMode && isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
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
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Web Development" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Slug</FormLabel>
                      <FormControl>
                        <Input placeholder="web-development" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              {/* ───────── DESCRIPTION ───────── */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={10}
                        placeholder="Brief description of this category..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Separator />

              {/* ───────── ACTIONS ───────── */}
              <div className="flex justify-end gap-3">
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
                      : "Update Category"
                    : isSubmitting
                      ? "Creating..."
                      : "Create Category"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
