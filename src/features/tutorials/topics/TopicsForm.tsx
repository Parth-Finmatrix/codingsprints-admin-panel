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

import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";

import {
  useCreateTopics,
  useGetSingleTopics,
  useUpdateTopics,
} from "@/utils/services/tutorials-services/topics.service";
import { useGetAllSectionsWithoutPage } from "@/utils/services/tutorials-services/sections.service";
import { getAxiosErrorMessage } from "@/utils/auth/getAxiosErrorMessage";
import { TopicFormSchema, TopicFormValues } from "@/utils/schema/topic.schema";
import { SectionAPIResponseType } from "@/utils/types/tutorials.Types";
import { ImageUpload } from "@/components/common/image-upload";

interface TopicFormProps {
  topicId?: string;
}

export default function TopicsForm({ topicId }: TopicFormProps) {
  const router = useRouter();
  const isEditMode = topicId !== "new";

  /* ───────── API ───────── */
  const { mutate: createTopic, isPending: creating } = useCreateTopics();
  const { mutate: updateTopic, isPending: updating } = useUpdateTopics(
    topicId || "",
  );
  const { data: initialData, isLoading } = useGetSingleTopics(topicId || "");
  const { data: sectionsData, isLoading: sectionsLoading } =
    useGetAllSectionsWithoutPage();

  const isSubmitting = creating || updating;

  /* ───────── FORM ───────── */
  const form = useForm<TopicFormValues>({
    resolver: zodResolver(TopicFormSchema),
    defaultValues: {
      tags: "",
      title: "",
      slug: "",
      content: "",
      section: "",
      imageUrl: undefined,
    },
  });

  /* ───────── PREFILL (EDIT MODE) ───────── */
  useEffect(() => {
    if (!isEditMode || !initialData?.data?.topicDto) return;

    const t = initialData.data.topicDto;

    form.reset({
      tags: t.tags?.join(", ") ?? "",
      title: t.title,
      slug: t.slug,
      content: t.content,
      section: t.sectionId,
      imageUrl: t?.imageUrl
        ? {
            url: t?.imageUrl?.url,
            fileKey: t?.imageUrl?.fileKey,
            uploadId: t?.imageUrl?.uploadId,
          }
        : undefined,
    });
  }, [isEditMode, initialData, form]);

  /* ───────── AUTO SLUG (CREATE ONLY) ───────── */
  const title = form.watch("title");
  useEffect(() => {
    if (!title || isEditMode) return;

    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    form.setValue("slug", slug, { shouldValidate: true });
  }, [title, isEditMode, form]);

  /* ───────── SUBMIT ───────── */
  const onSubmit = (values: TopicFormValues) => {
    const action = isEditMode ? updateTopic : createTopic;

    action(values, {
      onSuccess(res) {
        toast.success(res.message);
        router.push("/admin/tutorials/topics");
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
          {isEditMode ? "Update Topic" : "Create Topic"}
        </CardTitle>
        <CardDescription>
          Create structured learning topics under sections.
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
              {/* ───────── META INFO ───────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="tags"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tags</FormLabel>
                      <FormControl>
                        <Input placeholder="react, hooks, effects" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  name="section"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Section</FormLabel>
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
                                ? sectionsData?.data?.sectionDto?.find(
                                    (s: SectionAPIResponseType) =>
                                      s._id === field.value,
                                  )?.title
                                : "Select section"}
                              <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>

                        <PopoverContent className="w-72 p-0">
                          <Command>
                            <CommandInput placeholder="Search section..." />
                            <CommandEmpty>No section found.</CommandEmpty>
                            <CommandGroup>
                              {sectionsLoading ? (
                                <div className="p-3">
                                  <Spinner className="size-4" />
                                </div>
                              ) : (
                                sectionsData?.data?.sectionDto?.map(
                                  (section: SectionAPIResponseType) => (
                                    <CommandItem
                                      key={section._id}
                                      onSelect={() =>
                                        field.onChange(section._id)
                                      }
                                    >
                                      <Check
                                        className={cn(
                                          "mr-2 h-4 w-4",
                                          field.value === section._id
                                            ? "opacity-100"
                                            : "opacity-0",
                                        )}
                                      />
                                      {section.title}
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
              </div>

              <Separator />

              {/* ───────── TITLE & SLUG ───────── */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  name="title"
                  control={form.control}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="React useEffect Explained"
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
                        <Input placeholder="react-useeffect" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Separator />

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
                      : "Update Topic"
                    : isSubmitting
                      ? "Creating..."
                      : "Create Topic"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
