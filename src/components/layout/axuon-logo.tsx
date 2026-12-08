import Image from "next/image";
import { cn } from "@/lib/utils";

export function AxuonLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("flex w-fit max-w-full shrink-0 items-center justify-center", className)}>
      {compact ? (
        <Image src="/brand/favicon.svg" alt="Axuon CRM" width={32} height={32} unoptimized />
      ) : (
        <>
          <Image src="/brand/wordmark-onlight.svg" alt="Axuon CRM" width={200} height={49} unoptimized className="axuon-wordmark-light h-auto max-w-full" />
          <Image src="/brand/wordmark-dark.svg" alt="Axuon CRM" width={200} height={49} unoptimized className="axuon-wordmark-dark h-auto max-w-full" />
        </>
      )}
    </span>
  );
}
