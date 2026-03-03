import { mergeAttributes, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { VideoUploadNodeComponents } from "./video-upload-node";
import { NodeType } from "@tiptap/pm/model";

export type UploadFunction = (
  file: File,
  onProgress?: (event: { progress: number }) => void,
  abortSignal?: AbortSignal,
) => Promise<string>;

export interface VideoUploadNodeOptions {
  /**
   * The type of the node.
   * @default 'video'
   */
  type?: string | NodeType | undefined;
  /**
   * Acceptable file types for upload.
   * @default 'image/*'
   */
  accept?: string;
  /**
   * Maximum number of files that can be uploaded.
   * @default 1
   */
  limit?: number;
  /**
   * Maximum file size in bytes (0 for unlimited).
   * @default 0
   */
  maxSize?: number;
  /**
   * Function to handle the upload process.
   */
  upload?: UploadFunction;
  /**
   * Callback for upload errors.
   */
  onError?: (error: Error) => void;
  /**
   * Callback for successful uploads.
   */
  onSuccess?: (url: string) => void;
  /**
   * HTML attributes to add to the image element.
   * @default {}
   * @example { class: 'foo' }
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  HTMLAttributes: Record<string, any>;
}

declare module "@tiptap/react" {
  interface Commands<ReturnType> {
    videoUpload: {
      setImageUploadNode: (options?: VideoUploadNodeOptions) => ReturnType;
    };
  }
}

export const VideoUploadNodeExtension = Node.create({
  name: "videoUpload",

  group: "block",
  draggable: true,

  selectable: true,
  atom: true,

  addOptions() {
    return {
      type: "video",
      accept: "video/*",
      limit: 1,
      maxSize: 64 * 1024 * 1024,
      upload: undefined,
      onError: undefined,
      onSuccess: undefined,
      HTMLAttributes: {},
    };
  },

  addAttributes() {
    return {
      type: { default: this.options.type },
      accept: { default: this.options.accept },
      maxSize: { default: this.options.maxSize },
      limit: { default: this.options.limit },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(VideoUploadNodeComponents);
  },
});
