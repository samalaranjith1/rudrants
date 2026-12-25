"use client";

import * as React from "react";
import ButtonBase from "@mui/material/ButtonBase";
import Box from "@mui/material/Box";

import { cn } from "./utils";

type TabsCtx = { value?: string; setValue: (v: string) => void; id: string };
const Ctx = React.createContext<TabsCtx>({ setValue: () => {}, id: "" });

function Tabs({
  className,
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
}) {
  const [inner, setInner] = React.useState(defaultValue);
  const id = React.useId();
  const current = value ?? inner;
  const setValue = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  return (
    <Ctx.Provider value={{ value: current, setValue, id }}>
      <div data-slot="tabs" className={cn("flex flex-col gap-2", className)} {...props}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

function TabsList({ className, ...props }: React.ComponentProps<"div">) {
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tabs = Array.from(
      e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])'),
    );
    const i = tabs.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    const next =
      e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length]
      : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length]
      : e.key === "Home" ? tabs[0]
      : e.key === "End" ? tabs[tabs.length - 1]
      : null;
    if (next) {
      e.preventDefault();
      next.focus();
      next.click();
    }
  };
  return (
    <Box
      role="tablist"
      data-slot="tabs-list"
      onKeyDown={onKeyDown}
      className={cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex",
        className,
      )}
      {...(props as object)}
    />
  );
}

function TabsTrigger({
  className,
  value,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & { value: string }) {
  const ctx = React.useContext(Ctx);
  const active = ctx.value === value;
  return (
    <ButtonBase
      role="tab"
      type="button"
      id={`${ctx.id}-trigger-${value}`}
      aria-controls={`${ctx.id}-content-${value}`}
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      data-state={active ? "active" : "inactive"}
      data-slot="tabs-trigger"
      onClick={(e) => {
        props.onClick?.(e as React.MouseEvent<HTMLButtonElement>);
        ctx.setValue(value);
      }}
      className={cn(
        "data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...(props as object)}
    />
  );
}

function TabsContent({
  className,
  value,
  ...props
}: React.ComponentProps<"div"> & { value: string }) {
  const ctx = React.useContext(Ctx);
  const active = ctx.value === value;
  if (!active) return null;
  return (
    <div
      role="tabpanel"
      id={`${ctx.id}-content-${value}`}
      aria-labelledby={`${ctx.id}-trigger-${value}`}
      data-state="active"
      data-slot="tabs-content"
      tabIndex={0}
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
