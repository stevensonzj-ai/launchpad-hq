/** Small asterisk for a fact the changelog (or `updatedAt`) marks as changed. */
export function UpdatedAsterisk({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span className="ml-0.5 text-amber-300" title="Updated">
      <span aria-hidden="true">*</span>
      <span className="sr-only"> (updated)</span>
    </span>
  );
}
