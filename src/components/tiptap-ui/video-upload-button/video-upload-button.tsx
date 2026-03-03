"use client";

import { Button } from "@/components/tiptap-ui-primitive/button";
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { Video, VideoIcon } from "lucide-react";
import { insertVideo } from "./use-video-upload";

export function VideoUpload() {
  const { editor } = useTiptapEditor();

  return (
    <Button
      type="button"
      data-style="ghost"
      onClick={() => insertVideo(editor)}
    >
      <VideoIcon className="tiptap-button-icon" />
    </Button>
  );
}
