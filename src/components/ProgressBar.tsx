interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar = ({ current, total }: ProgressBarProps) => {
  return (
    <div className="w-full max-w-md px-2">
      <div className="flex gap-0.5 justify-between">
        {Array.from({ length: total }, (_, index) => (
          <div
            key={index}
            className={`flex-1 h-1.5 rounded-sm transition-all duration-300 ${
              index < current
                ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                : 'bg-gray-300'
            }`}
            style={{ maxWidth: '8px' }}
          />
        ))}
      </div>
    </div>
  );
};
