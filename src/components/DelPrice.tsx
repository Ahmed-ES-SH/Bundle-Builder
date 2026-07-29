interface DelPriceProps {
  content: string;
  className?: string;
}

export default function DelPrice({ content, className }: DelPriceProps) {
  return <del className={`${className} text-xs`}>{content}</del>;
}
