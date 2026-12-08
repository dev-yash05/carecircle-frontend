"use client";

import { Toaster as SonnerToaster, toast } from "sonner";

function useToast() {
  return { toast };
}

function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      richColors
      offset={{ bottom: "calc(5.25rem + env(safe-area-inset-bottom, 0px))" }}
      mobileOffset={{ bottom: "calc(5.25rem + env(safe-area-inset-bottom, 0px))" }}
    />
  );
}

export { Toaster, useToast, toast };
