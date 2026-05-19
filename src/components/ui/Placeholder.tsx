interface PlaceholderProps {
  tag?: string;
  meta?: string;
  label?: string;
  height?: number | string;
  className?: string;
}

export function Placeholder({
  tag,
  meta,
  label,
  height = 300,
  className = "",
}: PlaceholderProps) {
  return (
    <div
      className={`placeholder ${className}`}
      style={{ height, position: "relative" }}
    >
      {tag && <div className="ph-tag">{tag}</div>}
      {meta && <div className="ph-meta">{meta}</div>}
      {label && <div className="ph-label">{label}</div>}
    </div>
  );
}
