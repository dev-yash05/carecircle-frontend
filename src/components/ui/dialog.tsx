"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { animateSpring, prefersReducedMotion, project, rubberband } from "@/lib/gestures"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/*  Dialog (Desktop centered modal + Mobile 1:1 swipeable sheet)       */
/* ------------------------------------------------------------------ */

interface DialogContextValue {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const DialogContext = React.createContext<DialogContextValue | null>(null)

function useDialogContext() {
  const ctx = React.useContext(DialogContext)
  if (!ctx) throw new Error("Dialog compound components must be used within <Dialog>")
  return ctx
}

function Dialog({
  children,
  open: controlledOpen,
  onOpenChange,
}: {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}) {
  const [internalOpen, setInternalOpen] = React.useState(false)
  const open = controlledOpen ?? internalOpen
  const setOpen = React.useCallback(
    (v: React.SetStateAction<boolean>) => {
      const next = typeof v === "function" ? v(open) : v
      onOpenChange?.(next)
      if (controlledOpen === undefined) setInternalOpen(next)
    },
    [controlledOpen, onOpenChange, open]
  )

  return (
    <DialogContext.Provider value={{ open, setOpen }}>
      {children}
    </DialogContext.Provider>
  )
}

function DialogTrigger({
  children,
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const { setOpen } = useDialogContext()
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: () => void }>, {
      onClick: () => setOpen(true),
    })
  }
  return (
    <button type="button" onClick={() => setOpen(true)} {...props}>
      {children}
    </button>
  )
}

const DialogContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { open, setOpen } = useDialogContext()
  const [mounted, setMounted] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement | null>(null)
  const backdropRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const dragState = React.useRef<{
    active: boolean
    pointerId: number | null
    startY: number
    startTranslate: number
    currentY: number
    samples: Array<{ y: number; t: number }>
    cancelSpring: (() => void) | null
  }>({
    active: false,
    pointerId: null,
    startY: 0,
    startTranslate: 0,
    currentY: 0,
    samples: [],
    cancelSpring: null,
  })

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      panelRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  // Close on Escape
  React.useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [open, setOpen])

  // Entrance animation on mobile sheet
  React.useEffect(() => {
    if (!open) return
    const el = panelRef.current
    const backdrop = backdropRef.current
    if (!el || !backdrop) return

    const isMobile = window.innerWidth < 640
    if (isMobile) {
      const height = el.getBoundingClientRect().height || 400
      if (prefersReducedMotion()) {
        el.style.transform = "translateY(0px)"
        backdrop.style.opacity = "1"
        return
      }
      dragState.current.cancelSpring?.()
      dragState.current.cancelSpring = animateSpring({
        from: height,
        to: 0,
        dampingRatio: 1,
        response: 0.36,
        onUpdate: (y) => {
          dragState.current.currentY = y
          el.style.transform = `translateY(${y}px)`
          const progress = Math.max(0, Math.min(1, 1 - y / height))
          backdrop.style.opacity = String(progress)
        },
      })
    } else {
      el.style.transform = ""
      backdrop.style.opacity = "1"
    }

    return () => {
      dragState.current.cancelSpring?.()
    }
  }, [open])

  const updateVisual = React.useCallback((y: number) => {
    const el = panelRef.current
    const backdrop = backdropRef.current
    if (!el) return
    dragState.current.currentY = y
    el.style.transform = `translateY(${y}px)`
    if (backdrop) {
      const height = el.getBoundingClientRect().height || 400
      const progress = Math.max(0, Math.min(1, 1 - Math.max(0, y) / height))
      backdrop.style.opacity = String(progress)
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 640) return
    if (dragState.current.active) return

    const target = e.target as HTMLElement
    if (target.closest("[data-swipe-ignore], input, textarea, select, button, a")) {
      return
    }

    const el = panelRef.current
    if (!el) return
    // Only allow drag if scrolled to top
    if (el.scrollTop > 0) return

    dragState.current.cancelSpring?.()
    dragState.current.active = true
    dragState.current.pointerId = e.pointerId
    dragState.current.startY = e.clientY
    dragState.current.startTranslate = dragState.current.currentY
    dragState.current.samples = [{ y: e.clientY, t: performance.now() }]

    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // ignore if capture fails
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || e.pointerId !== dragState.current.pointerId) return
    const rawDelta = e.clientY - dragState.current.startY
    const rawY = dragState.current.startTranslate + rawDelta
    const nextY = rawY < 0 ? rubberband(rawY, 260, 0.35) : rawY

    const now = performance.now()
    dragState.current.samples.push({ y: e.clientY, t: now })
    if (dragState.current.samples.length > 5) {
      dragState.current.samples.shift()
    }

    updateVisual(nextY)
  }

  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || e.pointerId !== dragState.current.pointerId) return
    dragState.current.active = false
    dragState.current.pointerId = null

    const el = panelRef.current
    if (!el) return

    const samples = dragState.current.samples
    let velocity = 0
    if (samples.length >= 2) {
      const first = samples[0]
      const last = samples[samples.length - 1]
      const dt = (last.t - first.t) / 1000
      if (dt > 0.004) {
        velocity = (last.y - first.y) / dt
      }
    }

    const height = el.getBoundingClientRect().height || 400
    const currentY = dragState.current.currentY
    const projectedY = currentY + project(velocity, 0.994)

    const shouldDismiss =
      currentY > Math.min(130, height * 0.35) ||
      velocity > 550 ||
      (velocity > 150 && projectedY > height * 0.45)

    if (shouldDismiss) {
      dragState.current.cancelSpring = animateSpring({
        from: currentY,
        to: height + 24,
        velocity,
        dampingRatio: 1,
        response: 0.28,
        onUpdate: updateVisual,
        onComplete: () => setOpen(false),
      })
    } else {
      dragState.current.cancelSpring = animateSpring({
        from: currentY,
        to: 0,
        velocity,
        dampingRatio: 0.85,
        response: 0.32,
        onUpdate: updateVisual,
      })
    }
  }

  if (!open || !mounted) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-hidden sm:items-center sm:p-4">
      {/* Backdrop */}
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-200 ease-[var(--ease-out)]"
        onClick={() => setOpen(false)}
        aria-hidden
      />

      {/* Sheet on mobile, centered modal on desktop */}
      <div
        ref={setRefs}
        role="dialog"
        aria-modal
        className={cn(
          "relative z-50 w-full max-w-full min-w-0 max-h-[85dvh] overflow-y-auto overflow-x-hidden overscroll-contain border border-border bg-card shadow-2xl",
          "rounded-t-2xl px-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-2",
          "sm:max-w-lg sm:rounded-2xl sm:p-6 sm:animate-fade-in",
          className
        )}
        {...props}
      >
        {/* Mobile drag handle zone (1:1 vertical swipe-to-dismiss) */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          style={{ touchAction: "none" }}
          className="drag-handle -mx-4 -mt-2 mb-2 flex cursor-grab items-center justify-center py-3 active:cursor-grabbing sm:hidden"
          aria-hidden="true"
        >
          <div className="h-1 w-10 rounded-full bg-muted-foreground/35" />
        </div>

        {children}

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="pressable absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 before:absolute before:-inset-1 sm:right-4 sm:top-4 sm:h-8 sm:w-8"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>,
    document.body
  )
})
DialogContent.displayName = "DialogContent"

function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-col space-y-1.5 pr-9 text-left sm:pr-8", className)} {...props} />
  )
}

function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-2",
        className
      )}
      {...props}
    />
  )
}

function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={cn("text-lg font-semibold leading-snug tracking-tight", className)} {...props} />
  )
}

function DialogDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />
}

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
}
