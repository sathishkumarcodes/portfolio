"use client";

/*
 * Accessible primitives in the shadcn/ui style: Radix behaviour, local styling.
 */
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...p }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return <TabsPrimitive.List className={cn("flex gap-1 overflow-x-auto border-b border-line", className)} {...p} />;
}

export function TabsTrigger({ className, ...p }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        "-mb-px whitespace-nowrap border-b-2 border-transparent px-3 py-2.5 text-[0.9375rem] text-ink-2 transition-colors hover:text-ink",
        "data-[state=active]:border-[var(--project-accent,var(--color-accent))] data-[state=active]:text-ink",
        className,
      )}
      {...p}
    />
  );
}

export const TabsContent = TabsPrimitive.Content;

/** Single-select filter chips. Always has a value (clicking the active chip keeps it). */
export function FilterGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <ToggleGroupPrimitive.Root
      type="single"
      value={value}
      onValueChange={(v) => v && onChange(v as T)}
      aria-label={label}
      className="flex flex-wrap gap-2"
    >
      {options.map((o) => (
        <ToggleGroupPrimitive.Item
          key={o.value}
          value={o.value}
          className={cn(
            "border border-line-strong px-3.5 py-1.5 text-[0.875rem] text-ink-2 transition-colors hover:border-ink hover:text-ink",
            "data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-paper",
          )}
        >
          {o.label}
          {o.count != null && <span className="ml-1.5 font-mono text-[0.75rem]">{o.count}</span>}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  );
}

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...p }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item className={cn("border-b border-line", className)} {...p} />;
}

export function AccordionTrigger({ className, children, ...p }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header>
      <AccordionPrimitive.Trigger
        className={cn("group flex w-full items-center justify-between gap-4 py-4 text-left text-ink hover:text-accent", className)}
        {...p}
      >
        {children}
        <ChevronDown size={18} aria-hidden className="shrink-0 text-ink-3 transition-transform group-data-[state=open]:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, ...p }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return <AccordionPrimitive.Content className={cn("pb-5 text-ink-2", className)} {...p} />;
}

/** Side drawer for supporting artifacts and evidence. */
export function Drawer({
  trigger,
  title,
  description,
  children,
}: {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-ink/20" />
        <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-line bg-paper shadow-[0_0_0_1px_rgba(0,0,0,0.02)] focus:outline-none">
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
            <div>
              <DialogPrimitive.Title className="font-display text-2xl leading-tight text-ink">{title}</DialogPrimitive.Title>
              {description && <DialogPrimitive.Description className="mt-1 text-[0.9375rem] text-ink-2">{description}</DialogPrimitive.Description>}
            </div>
            <DialogPrimitive.Close className="p-1.5 text-ink-2 hover:text-ink" aria-label="Close">
              <X size={18} aria-hidden />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
