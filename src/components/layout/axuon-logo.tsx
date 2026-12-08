import Image from "next/image";
import { cn } from "@/lib/utils";

export function AxuonLogo({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-lg", compact ? "size-8 bg-[#fdfdfd]" : "w-fit max-w-full bg-[#001b2b] px-4 py-3", className)}>
      {compact ? (
        <Image src="/brand/mark.png" alt="Axuon CRM" width={512} height={394} unoptimized className="h-auto w-4/5" />
      ) : (
        <Image src="/brand/wordmark.png" alt="Axuon CRM" width={467} height={120} unoptimized className="h-auto w-44 max-w-full" />
      )}
    </span>
  );
}
