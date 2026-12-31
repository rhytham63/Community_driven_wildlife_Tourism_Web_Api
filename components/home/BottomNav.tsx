import Link from "next/link";
import type { ReactNode } from "react";
import {
  CameraIcon,
  HomeIcon,
  MapIcon,
  UserIcon,
  UsersIcon,
} from "@/components/ui/icons";

type NavItemProps = {
  label: string;
  icon: ReactNode;
  href?: string;
  active?: boolean;
};

function NavItem({ label, icon, href, active }: NavItemProps) {
  const content = (
    <>
      <span className={active ? "text-forest-700" : ""}>{icon}</span>
      <span
        className={`text-[11px] font-medium ${
          active ? "text-forest-700" : "text-muted"
        }`}
      >
        {label}
      </span>
    </>
  );

  const className = "flex flex-col items-center gap-1 py-1";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} title="Coming soon">
      {content}
    </button>
  );
}

export default function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-forest-900/5 bg-white/95 px-4 pb-3 pt-2 shadow-[0_-8px_30px_rgba(20,45,30,0.08)] backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 items-end">
        <NavItem
          href="/"
          label="Home"
          active
          icon={<HomeIcon className="h-5 w-5" />}
        />
        <NavItem
          label="Routes"
          icon={<MapIcon className="h-5 w-5 text-sun" />}
        />

        <div className="flex justify-center">
          <button
            type="button"
            aria-label="Identify species with camera"
            className="-mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-forest-700 text-white shadow-lg shadow-forest-900/30 ring-4 ring-cream transition hover:bg-forest-600"
          >
            <CameraIcon className="h-7 w-7" />
          </button>
        </div>

        <NavItem
          label="Local"
          icon={<UsersIcon className="h-5 w-5 text-[#3F7EA6]" />}
        />
        <NavItem
          label="Profile"
          icon={<UserIcon className="h-5 w-5 text-[#3F7EA6]" />}
        />
      </div>
    </nav>
  );
}
