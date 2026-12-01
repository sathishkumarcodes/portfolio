"use client";

import { FileText } from "lucide-react";
import { Drawer } from "@/components/ui/primitives";

export function EvidenceDrawerButton({
  label,
  title,
  description,
  children,
}: {
  label: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Drawer
      title={title}
      description={description}
      trigger={
        <button
          type="button"
          className="my-3 inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 text-[0.875rem] text-ink hover:border-ink"
        >
          <FileText size={15} aria-hidden />
          {label}
        </button>
      }
    >
      {children}
    </Drawer>
  );
}
