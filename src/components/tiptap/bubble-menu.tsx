"use client";

import type { Editor } from "@tiptap/react";
import { BubbleMenu as TiptapBubbleMenu } from "@tiptap/react/menus";
import { Toggle } from "@/components/ui/toggle";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Code2,
  Image,
} from "lucide-react";
import { Level } from "../tiptap-ui/heading-button";

export function BubbleMenu({ editor }: { editor: Editor }) {
  const headingLevels: Level[] = [1, 2, 3, 4];
  return (
    <TiptapBubbleMenu
      editor={editor}
      shouldShow={({ state }) => !state.selection.empty}
      className="flex items-center gap-1 rounded-md border bg-background shadow-md px-1 py-1 z-50"
    >
      {/* ---------- HEADINGS ---------- */}
      {headingLevels.map((level) => (
        <Toggle
          key={level}
          size="sm"
          pressed={editor.isActive("heading", { level })}
          onPressedChange={() =>
            editor.chain().focus().toggleHeading({ level }).run()
          }
        >
          H{level}
        </Toggle>
      ))}

      <div className="w-px h-5 bg-border mx-1" />
      <Toggle
        size="sm"
        pressed={editor.isActive("bold")}
        onPressedChange={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("italic")}
        onPressedChange={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("underline")}
        onPressedChange={() => editor.chain().focus().toggleUnderline().run()}
      >
        <Underline className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("strike")}
        onPressedChange={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("code")}
        onPressedChange={() => editor.chain().focus().toggleCode().run()}
      >
        <Code className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("code")}
        onPressedChange={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        <Code2 className="h-4 w-4" />
      </Toggle>

      <Toggle
        size="sm"
        pressed={editor.isActive("code")}
        onPressedChange={() =>
          editor.chain().focus().setImageUploadNode().run()
        }
      >
        <Image className="h-4 w-4" />
      </Toggle>
    </TiptapBubbleMenu>
  );
}
