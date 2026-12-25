"use client";

import * as React from "react";
import ButtonBase from "@mui/material/ButtonBase";
import Collapse from "@mui/material/Collapse";
import { ChevronDownIcon } from "lucide-react@0.487.0";

import { cn } from "./utils";

type RootCtx = { isOpen: (v: string) => boolean; toggle: (v: string) => void };
const RootContext = React.createContext<RootCtx>({ isOpen: () => false, toggle: () => {} });
const ItemContext = React.createContext<{ value: string; open: boolean; id: string }>({
  value: "",
  open: false,
  id: "",
});

function Accordion({
  type = "single",
  collapsible,
  value,
  defaultValue,
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  type?: "single" | "multiple";
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (v: any) => void;
}) {
  const toArr = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : v ? [v] : []);
  const [inner, setInner] = React.useState<string[]>(toArr(defaultValue));
  const open = value !== undefined ? toArr(value) : inner;
  const toggle = (v: string) => {
    let next: string[];
    if (type === "multiple") next = open.includes(v) ? open.filter((x) => x !== v) : [...open, v];
    else if (open.includes(v)) next = collapsible ? [] : open;
    else next = [v];
    if (value === undefined) setInner(next);
    onValueChange?.(type === "multiple" ? next : (next[0] ?? ""));
  };
  return (
    <RootContext.Provider value={{ isOpen: (v) => open.includes(v), toggle }}>
      <div data-slot="accordion" {...props} />
    </RootContext.Provider>
  );
}

function AccordionItem({
  className,
  value,
  ...props
}: React.ComponentProps<"div"> & { value: string }) {
  const root = React.useContext(RootContext);
  const open = root.isOpen(value);
  const id = React.useId();
  return (
    <ItemContext.Provider value={{ value, open, id }}>
      <div
        data-slot="accordion-item"
        data-state={open ? "open" : "closed"}
        className={cn("border-b last:border-b-0", className)}
        {...props}
      />
    </ItemContext.Provider>
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"button">) {
  const root = React.useContext(RootContext);
  const item = React.useContext(ItemContext);
  return (
    <h3 className="flex">
      <ButtonBase
        data-slot="accordion-trigger"
        data-state={item.open ? "open" : "closed"}
        id={`${item.id}-trigger`}
        aria-expanded={item.open}
        aria-controls={`${item.id}-content`}
        onClick={(e) => {
          props.onClick?.(e as React.MouseEvent<HTMLButtonElement>);
          root.toggle(item.value);
        }}
        className={cn(
          "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
          className,
        )}
        {...(props as object)}
      >
        {children}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </ButtonBase>
    </h3>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  const item = React.useContext(ItemContext);
  return (
    <Collapse in={item.open} timeout={200} unmountOnExit={false}>
      <div
        role="region"
        id={`${item.id}-content`}
        aria-labelledby={`${item.id}-trigger`}
        data-slot="accordion-content"
        data-state={item.open ? "open" : "closed"}
        className="overflow-hidden text-sm"
        {...props}
      >
        <div className={cn("pt-0 pb-4", className)}>{children}</div>
      </div>
    </Collapse>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
