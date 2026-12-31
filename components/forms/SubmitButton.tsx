import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";

type SubmitButtonProps = {
  children: ReactNode;
  loading?: boolean;
};

export default function SubmitButton({ children, loading }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="group relative flex h-14 w-full items-center justify-center rounded-2xl bg-forest-800 px-6 text-base font-semibold text-white shadow-lg shadow-forest-900/20 transition hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      <span>{loading ? "Please wait..." : children}</span>
      <ArrowRightIcon className="absolute right-6 h-5 w-5 transition-transform group-hover:translate-x-1" />
    </button>
  );
}
