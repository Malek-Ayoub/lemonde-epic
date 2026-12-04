type AdminReorderButtonsProps = {
  action: (formData: FormData) => Promise<void>;
  fields: Record<string, string>;
  canMoveUp: boolean;
  canMoveDown: boolean;
};

const buttonClass =
  "rounded border border-hairline px-2.5 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:border-foreground";

export function AdminReorderButtons({
  action,
  fields,
  canMoveUp,
  canMoveDown,
}: AdminReorderButtonsProps) {
  return (
    <div className="flex gap-1">
      <form action={action}>
        {Object.entries(fields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        <input type="hidden" name="direction" value="up" />
        <button
          type="submit"
          disabled={!canMoveUp}
          className={buttonClass}
          aria-label="نقل لأعلى"
        >
          أعلى
        </button>
      </form>
      <form action={action}>
        {Object.entries(fields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        <input type="hidden" name="direction" value="down" />
        <button
          type="submit"
          disabled={!canMoveDown}
          className={buttonClass}
          aria-label="نقل لأسفل"
        >
          أسفل
        </button>
      </form>
    </div>
  );
}
