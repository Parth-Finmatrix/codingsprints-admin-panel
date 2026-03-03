import { Editor } from "@tiptap/react";

export function insertVideo(editor: Editor | null) {
  if (!editor || !editor.isEditable) return false;

  return editor.chain().focus().insertContent({ type: "videoUpload" }).run();
}
