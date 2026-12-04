export function Field({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  dir,
  placeholder,
  rows,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  required?: boolean;
  type?: "text" | "number" | "email" | "password";
  dir?: "rtl" | "ltr";
  placeholder?: string;
  rows?: number;
}) {
  const shared =
    "mt-1.5 w-full rounded border border-hairline bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-foreground";

  return (
    <label className="block text-sm text-muted">
      <span>
        {label}
        {required ? <span className="text-brand"> *</span> : null}
      </span>
      {rows ? (
        <textarea
          name={name}
          rows={rows}
          dir={dir}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={shared}
        />
      ) : (
        <input
          name={name}
          type={type}
          dir={dir}
          required={required}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={shared}
          step={type === "number" ? "any" : undefined}
        />
      )}
    </label>
  );
}

export function FormCard({
  title,
  children,
  action,
  submitLabel,
  danger,
}: {
  title: string;
  children: React.ReactNode;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  danger?: boolean;
}) {
  return (
    <form
      action={action}
      className="space-y-4 rounded border border-hairline bg-background p-5"
    >
      <h2 className="text-base font-bold text-foreground">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
      <div className="pt-1">
        <button
          type="submit"
          className={
            danger
              ? "rounded bg-foreground px-4 py-2 text-sm text-background hover:opacity-90"
              : "rounded bg-foreground px-4 py-2 text-sm text-background hover:opacity-90"
          }
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
