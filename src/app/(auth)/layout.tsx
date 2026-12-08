import { AuroraBackground } from "@/components/reactbits/AuroraBackground";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuroraBackground className="flex min-h-dvh items-center justify-center p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-[calc(1rem+env(safe-area-inset-top,0px))] sm:p-6">
      <div className="w-full max-w-md">{children}</div>
    </AuroraBackground>
  );
}
