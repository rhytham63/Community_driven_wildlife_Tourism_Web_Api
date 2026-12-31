import Link from "next/link";
import type { ReactNode } from "react";
import ForestScene from "@/components/illustrations/ForestScene";

type AuthShellProps = {
  animal: "tiger" | "rhino";
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function AuthShell({
  animal,
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-cream lg:flex lg:items-center lg:justify-center lg:p-10">
      <div className="w-full lg:grid lg:max-w-5xl lg:grid-cols-[1.05fr_1fr] lg:overflow-hidden lg:rounded-[40px] lg:bg-cream-soft lg:shadow-2xl lg:shadow-forest-950/10 lg:ring-1 lg:ring-forest-900/5">
        <div className="relative h-64 overflow-hidden rounded-b-[36px] sm:h-80 lg:h-auto lg:min-h-[660px] lg:rounded-b-none">
          <ForestScene
            animal={animal}
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <div className="mx-auto w-full max-w-md px-6 pb-10 pt-8 sm:px-10 lg:py-14">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-forest-700 transition hover:text-forest-900"
          >
            <span aria-hidden="true">←</span> Back to home
          </Link>

          <h1 className="font-display text-center text-4xl font-semibold tracking-tight text-forest-700 lg:text-[2.6rem]">
            {title}
          </h1>
          <p className="mt-2 text-center text-[15px] text-muted">{subtitle}</p>

          <div className="mt-8">{children}</div>

          {footer ? (
            <div className="mt-8 text-center text-sm text-muted">{footer}</div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
