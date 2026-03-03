import { Plugin } from "@tiptap/pm/state";
import type { Editor } from "@tiptap/core";

export const DeleteUploadthingImagePlugin = (editor: Editor) =>
  new Plugin({
    appendTransaction(transactions, oldState, newState) {
      if (!transactions.some((tr) => tr.docChanged)) {
        return null;
      }

      const oldFileKeys = new Set<string>();
      const newFileKeys = new Set<string>();

      oldState.doc.descendants((node) => {
        if (node.type.name === "image" && node.attrs?.fileKey) {
          oldFileKeys.add(node.attrs.fileKey);
        }
      });

      newState.doc.descendants((node) => {
        if (node.type.name === "image" && node.attrs?.fileKey) {
          newFileKeys.add(node.attrs.fileKey);
        }
      });

      for (const fileKey of oldFileKeys) {
        if (!newFileKeys.has(fileKey)) {
          // 🔥 Image removed → delete from UploadThing
          fetch("/api/uploadthing/delete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fileKey }),
          });
        }
      }

      // ✅ REQUIRED: explicitly return null
      return null;
    },
  });
