"use client"

import * as React from "react"
import { Drawer } from "@base-ui/react/drawer"

import { cn } from "@/lib/utils"

function Sheet({
  swipeDirection = "right",
  ...props
}: React.ComponentProps<typeof Drawer.Root>) {
  return <Drawer.Root swipeDirection={swipeDirection} {...props} />
}

const SheetTrigger = Drawer.Trigger
const SheetClose = Drawer.Close
const SheetTitle = Drawer.Title
const SheetDescription = Drawer.Description

function SheetContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Drawer.Popup>) {
  return (
    <Drawer.Portal>
      <Drawer.Backdrop className="fixed inset-0 z-50 bg-black/50" />
      <Drawer.Viewport>
        <Drawer.Popup
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex h-full w-3/4 max-w-sm flex-col border-l bg-white p-6 shadow-lg",
            className
          )}
          {...props}
        >
          <Drawer.Content>{children}</Drawer.Content>
        </Drawer.Popup>
      </Drawer.Viewport>
    </Drawer.Portal>
  )
}

function SheetHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-2 text-left", className)}
      {...props}
    />
  )
}

function SheetFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
