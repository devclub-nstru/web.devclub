import Image from "next/image";
import type { Field } from "../content/editor";

export const control =
  "w-full min-w-0 rounded-tool border border-ink/15 bg-white px-3 py-2 text-base text-ink shadow-xs outline-offset-2 focus-visible:outline-2 focus-visible:outline-amber-600";
export function EditorField({
  field,
  value,
  change,
  upload,
}: {
  field: Field;
  value: string;
  change: (s: string) => void;
  upload: (file: File) => void;
}) {
  const props = {
    className: control,
    value,
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => change(event.target.value),
  };
  const preview = value || field.thumbnail;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={field.key} className="font-medium wrap-anywhere">
          {field.label}
        </label>
        {value !== field.value && (
          <button
            className="shrink-0 text-xs underline"
            onClick={() => change(field.value)}
          >
            Use default
          </button>
        )}
      </div>
      {field.kind === "image" && (
        <div className="flex flex-wrap items-center gap-3">
          {preview && /^(https:\/\/|\/(?!\/))/i.test(preview) && (
            <Image
              width={160}
              height={96}
              className="h-24 w-40 rounded-tool bg-ink/5 object-contain"
              src={preview}
              alt=""
              unoptimized
              referrerPolicy="no-referrer"
            />
          )}
          <input
            aria-label={"Upload " + field.label}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="max-w-full min-w-0 text-sm file:mr-3 file:rounded-tool file:bg-ink/5 file:px-3 file:py-2"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) upload(file);
              e.target.value = "";
            }}
          />
        </div>
      )}
      {field.options ? (
        <select id={field.key} {...props}>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : field.kind === "text" &&
        (field.value.length > 64 ||
          field.label === "Event details" ||
          field.value.includes("\n")) ? (
        <textarea
          id={field.key}
          {...props}
          rows={Math.min(10, 3 + Math.floor(field.value.length / 90))}
        />
      ) : (
        <input
          id={field.key}
          {...props}
          placeholder={
            field.kind === "image"
              ? "Upload or enter an HTTPS image URL"
              : undefined
          }
          type={field.kind === "image" ? "text" : field.kind}
        />
      )}
    </div>
  );
}
