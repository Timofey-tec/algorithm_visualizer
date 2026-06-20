interface BarProps {
  value: number;
  maxValue: number;
  state: 'normal' | 'comparing' | 'placed';
}

const colors = {
  normal: 'bg-blue-500',
  comparing: 'bg-yellow-400',
  placed: 'bg-green-500',
};

export default function Bar({ value, maxValue, state }: BarProps) {
  const heightPct = (value / maxValue) * 100;
  return (
    <div
      className={`${colors[state]} transition-colors duration-100 rounded-t-sm grow min-w-0`}
      style={{ height: `${heightPct}%` }}
      title={String(value)}
    />
  );
}
