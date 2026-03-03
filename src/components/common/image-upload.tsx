// "use client";

// import Image from "next/image";
// import { useCallback, useState } from "react";
// import { useDropzone } from "react-dropzone";
// import { Loader2, X, ImageIcon } from "lucide-react";
// import { useUploadThing } from "@/lib/uploadthing";
// import { Button } from "@/components/ui/button";
// import { Skeleton } from "@/components/ui/skeleton";

// interface ImageUploadProps {
//   value?: string; // final uploaded URL
//   onChange: (url?: string) => void;
//   disabled?: boolean;
// }

// export function ImageUpload({ value, onChange, disabled }: ImageUploadProps) {
//   const [preview, setPreview] = useState<string | null>(null);
//   const [progress, setProgress] = useState(0);

//   const { startUpload, isUploading } = useUploadThing("imageUploader", {
//     onUploadProgress: setProgress,
//     onClientUploadComplete(res) {
//       const uploaded = res?.[0];

//       if (uploaded?.url) {
//         onChange(uploaded.url); // ✅ store URL in form
//       }
//       setPreview(null);
//       setProgress(0);
//     },
//   });

//   const onDrop = useCallback(
//     (files: File[]) => {
//       const file = files[0];
//       if (!file) return;

//       setPreview(URL.createObjectURL(file));
//       startUpload([file]);
//     },
//     [startUpload],
//   );

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: { "image/*": [] },
//     maxFiles: 1,
//     disabled: disabled || isUploading,
//   });

//   return (
//     <div className="space-y-3">
//       {/* FINAL IMAGE (FROM FORM VALUE) */}
//       {value && !isUploading && (
//         <div className="relative w-48 overflow-hidden rounded-md border">
//           <Image
//             src={value}
//             alt="Uploaded image"
//             width={200}
//             height={120}
//             className="h-32 w-full object-cover"
//           />

//           <Button
//             type="button"
//             size="icon"
//             variant="destructive"
//             className="absolute right-2 top-2 h-7 w-7"
//             onClick={() => onChange(undefined)}
//             // onClick={() => han(undefined)}
//             disabled={disabled}
//           >
//             <X className="h-4 w-4" />
//           </Button>
//         </div>
//       )}

//       {/* PREVIEW + SKELETON WHILE UPLOADING */}
//       {isUploading && (
//         <div className="w-48 space-y-2">
//           {preview ? (
//             <Image
//               src={preview}
//               alt="Preview"
//               width={200}
//               height={120}
//               className="h-32 w-full rounded-md object-cover opacity-70"
//             />
//           ) : (
//             <Skeleton className="h-32 w-full rounded-md" />
//           )}

//           <div className="flex items-center gap-2 text-xs text-muted-foreground">
//             <Loader2 className="h-3 w-3 animate-spin" />
//             Uploading… {progress}%
//           </div>
//         </div>
//       )}

//       {/* DROPZONE */}
//       {!value && !isUploading && (
//         <div
//           {...getRootProps()}
//           className={`flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed p-6 text-center transition ${
//             isDragActive
//               ? "border-primary bg-primary/5"
//               : "border-muted-foreground/25"
//           }`}
//         >
//           <input {...getInputProps()} />
//           <ImageIcon className="mb-2 h-6 w-6 text-muted-foreground" />
//           <p className="text-sm text-muted-foreground">
//             Drag & drop or click to upload
//           </p>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Loader2, X, ImageIcon } from "lucide-react";
import { useUploadThing } from "@/lib/uploadthing";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export interface ImageUploadValue {
  url: string;
  fileKey: string;
  uploadId: string;
}

interface ImageUploadProps {
  value?: ImageUploadValue;
  onChange: (value?: ImageUploadValue) => void;
  disabled?: boolean;
}

export function ImageUpload({ value, onChange, disabled }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // ✅ NOW FULLY TYPED
  const { startUpload, isUploading } = useUploadThing("imageUploader", {
    onUploadProgress: setProgress,

    onClientUploadComplete(res) {
      const uploaded = res?.[0];
      console.log("uploaded =>", uploaded);
      if (!uploaded) return;

      // ✅ NO ERROR HERE ANYMORE
      onChange({
        url: uploaded.serverData.url,
        fileKey: uploaded.serverData.fileKey,
        uploadId: uploaded.serverData.uploadId,
      });

      setPreview(null);
      setProgress(0);
    },
  });

  const onDrop = useCallback(
    (files: File[]) => {
      const file = files[0];
      if (!file) return;

      setPreview(URL.createObjectURL(file));
      startUpload([file]);
    },
    [startUpload],
  );

  const deleteImage = async () => {
    if (!value || deleting) return;
    if (!confirm("Delete this image?")) return;

    console.log("delete value =>", value);

    try {
      setDeleting(true);
      await fetch(`/api/uploads/${value.fileKey}`, {
        method: "DELETE",
      });
      onChange(undefined);
    } finally {
      setDeleting(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
    disabled: disabled || isUploading,
  });

  return (
    <div className="space-y-3">
      {value && !isUploading && (
        <div className="relative w-48 overflow-hidden rounded-md border">
          <Image
            src={value.url}
            alt="Uploaded image"
            width={200}
            height={120}
            className="h-32 w-full object-cover"
          />

          <Button
            type="button"
            size="icon"
            variant="destructive"
            className="absolute right-2 top-2 h-7 w-7"
            onClick={deleteImage}
            disabled={disabled || deleting}
          >
            {deleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <X className="h-4 w-4" />
            )}
          </Button>
        </div>
      )}

      {isUploading && (
        <div className="w-48 space-y-2">
          {preview ? (
            <Image
              src={preview}
              alt="Preview"
              width={200}
              height={120}
              className="h-32 w-full rounded-md object-cover opacity-70"
            />
          ) : (
            <Skeleton className="h-32 w-full rounded-md" />
          )}

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="h-3 w-3 animate-spin" />
            Uploading… {progress}%
          </div>
        </div>
      )}

      {!value && !isUploading && (
        <div
          {...getRootProps()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed p-6 text-center transition ${
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25"
          }`}
        >
          <input {...getInputProps()} />
          <ImageIcon className="mb-2 h-6 w-6 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Drag & drop or click to upload
          </p>
        </div>
      )}
    </div>
  );
}
