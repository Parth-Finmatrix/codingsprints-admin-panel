import { Plugin } from "@tiptap/pm/state";
import type { Editor } from "@tiptap/core";

export const DeleteUploadthingVideoPlugin = (editor: Editor) =>
  new Plugin({
    appendTransaction(transactions, oldState, newState) {
      if (!transactions.some((tr) => tr.docChanged)) {
        return null;
      }

      const oldFileKeys = new Set<string>();
      const newFileKeys = new Set<string>();

      // Collect videos from OLD doc
      oldState.doc.descendants((node) => {
        if (node.type.name === "video" && node.attrs?.fileKey) {
          oldFileKeys.add(node.attrs.fileKey);
        }
      });

      // Collect videos from NEW doc
      newState.doc.descendants((node) => {
        if (node.type.name === "video" && node.attrs?.fileKey) {
          newFileKeys.add(node.attrs.fileKey);
        }
      });

      // Deleted videos = in old but not in new
      for (const fileKey of oldFileKeys) {
        if (!newFileKeys.has(fileKey)) {
          fetch("/api/uploadthing/delete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fileKey }),
          });
        }
      }

      // ✅ REQUIRED
      return null;
    },
  });
