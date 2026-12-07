import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type DownloadCvButtonProps = {
  id?: string;
  size?: "default" | "compact";
  className?: string;
};

export function DownloadCvButton({
  id,
  size = "default",
  className,
}: DownloadCvButtonProps) {
  return (
    <a
      id={id}
      href={site.cv.href}
      download={site.cv.fileName}
      className={cn(
        "font-mono inline-flex min-h-11 w-fit shrink-0 items-center rounded-[7px] text-sm/[18px] whitespace-nowrap text-neutral-950 outline outline-1 outline-black",
        size === "compact" ? "p-3" : "p-4",
        "transition-[background-color,color,transform] duration-300 ease-out",
        "hover:bg-neutral-950 hover:text-white active:scale-[0.97]",
        "focus-visible:outline-2 focus-visible:outline-offset-2",
        className
      )}
    >
      Download CV
    </a>
  );
}
