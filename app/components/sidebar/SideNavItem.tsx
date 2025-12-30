import { cn } from "@/utils/cn";
import Link from "next/link";

export function SideNavItem({
  href,
  label,
  active,
  icon,
}: {
  href: string;
  label: string;
  active?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
        active
          ? "bg-neutral-800 text-white"
          : "text-neutral-400 hover:text-white hover:bg-neutral-800"
      )}
    >
      {icon}
      {label}
    </Link>
  );
}
