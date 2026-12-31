import { passwordStrength } from "@/lib/password-strength";

const levels = [
  { label: "", bar: "" },
  { label: "Too weak", bar: "bg-red-500" },
  { label: "Fair", bar: "bg-sun" },
  { label: "Good", bar: "bg-forest-500" },
  { label: "Strong", bar: "bg-forest-700" },
];

export default function PasswordStrength({
  id,
  password,
}: {
  id: string;
  password: string;
}) {
  const score = passwordStrength(password);
  const { label, bar } = levels[score];

  return (
    <div className="flex items-center gap-3">
      <div aria-hidden="true" className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
              step <= score ? bar : "bg-forest-900/10"
            }`}
          />
        ))}
      </div>
      <p
        id={id}
        role="status"
        className="min-w-[72px] text-right text-xs font-semibold text-muted"
      >
        {label ? <span className="sr-only">Password strength: </span> : null}
        {label}
      </p>
    </div>
  );
}
