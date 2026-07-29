interface ProductBadgeProps {
  badge?: string;
}

export default function ProductBadge({ badge }: ProductBadgeProps) {
  if (!badge) return null;

  return (
    <div className="bg-primary text-xs w-fit text-white p-1 rounded-sm text-center">
      <span>{badge}</span>
    </div>
  );
}
