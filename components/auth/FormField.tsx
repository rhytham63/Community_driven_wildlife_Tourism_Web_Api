"use client";

import { useState } from "react";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "@/components/ui/icons";

type FormFieldProps = ComponentPropsWithRef<"input"> & {
  label: string;
  error?: string;
  icon?: "mail" | "lock" | "none";
  labelAction?: ReactNode;
  hint?: ReactNode;
};

export default function FormField({
  label,
  error,
  icon = "none",
  labelAction,
  hint,
  type = "text",
  id,
  className,
  ...rest
}: FormFieldProps) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;
  const Icon = icon === "mail" ? MailIcon : icon === "lock" ? LockIcon : null;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-muted">
          {label}
        </label>
        {labelAction}
      </div>

      <div className="relative">
        {Icon ? (
          <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-forest-700/70" />
        ) : null}

        <input
          id={id}
          type={inputType}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={[
            "h-14 w-full rounded-2xl border bg-white text-[15px] text-ink shadow-[0_1px_2px_rgba(20,45,30,0.04)] outline-none transition placeholder:text-muted/70 focus:ring-4",
            Icon ? "pl-12" : "pl-5",
            isPassword ? "pr-12" : "pr-5",
            error
              ? "border-red-400 focus:border-red-400 focus:ring-red-100"
              : "border-forest-900/10 focus:border-forest-500 focus:ring-forest-500/15",
            className ?? "",
          ].join(" ")}
          {...rest}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={() => setShow((value) => !value)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition hover:text-forest-700"
          >
            {show ? (
              <EyeOffIcon className="h-5 w-5" />
            ) : (
              <EyeIcon className="h-5 w-5" />
            )}
          </button>
        ) : null}
      </div>

      {hint && !error ? <div className="mt-2">{hint}</div> : null}

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
