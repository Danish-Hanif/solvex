import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-red-500">
          {eyebrow}
        </p>
      ) : null}
      <div className="flex w-full items-end justify-between gap-4">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-2xl font-semibold uppercase  text-zinc-950 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="text-sm leading-6 text-zinc-500 sm:text-base">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}
