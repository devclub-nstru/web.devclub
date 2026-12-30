import Image from "next/image";
import { useState } from "react";
import type { NewsletterIssue } from "@/app/data/newsletter";
import { Mail } from "../ui/doodles";

const coverSizes = {
  reader: "aspect-video w-full rounded-lg",
  archive: "aspect-video w-16 shrink-0 rounded-md @min-[22rem]:w-22 @lg:w-28",
  preview: "aspect-video w-full rounded-md",
};

export function NewsletterCover({
  issue,
  variant,
}: {
  issue: NewsletterIssue;
  variant: keyof typeof coverSizes;
}) {
  const [failed, setFailed] = useState("");
  return (
    <div
      className={
        "relative grid place-items-center overflow-hidden border border-ink/10 bg-(--color-surface) " +
        coverSizes[variant]
      }
    >
      {issue.coverImage && failed !== issue.coverImage ? (
        <Image
          src={issue.coverImage}
          alt={variant === "reader" ? issue.title : ""}
          fill
          unoptimized
          loading={variant === "reader" ? "eager" : "lazy"}
          onError={() => setFailed(issue.coverImage)}
          className={
            variant === "archive"
              ? "object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:pointer-fine:group-hover:scale-105"
              : "object-contain"
          }
        />
      ) : (
        <Mail className="h-auto w-1/4 max-w-16" />
      )}
    </div>
  );
}
