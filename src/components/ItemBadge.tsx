interface ItemBadgeProps {
  content: string;
  className: string;
}

export default function ItemBadge({ content, className }: ItemBadgeProps) {
  return (
    <div
      className={`bg-priamry text-xs w-fit text-white p-1 rounded-sm text-center className ${className}`}
    >
      <span>{content}</span>
    </div>
  );
}
