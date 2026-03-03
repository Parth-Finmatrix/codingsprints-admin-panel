import { Image } from "@tiptap/extension-image";

export const CustomImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      fileKey: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-file-key"),
        renderHTML: (attrs) => ({
          "data-file-key": attrs.fileKey,
        }),
      },
    };
  },
});
