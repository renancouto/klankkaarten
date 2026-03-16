interface CardProps {
  onClick: () => void;
  gradient: string;
  children: React.ReactNode;
  centered?: boolean;
}

export const Card = ({ onClick, gradient, children, centered = true }: CardProps) => {
  return (
    <div
      onClick={onClick}
      className={`w-full aspect-[3/2] portrait:aspect-[3/4] bg-gradient-to-br ${gradient} rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95 flex ${centered ? 'items-center justify-center' : 'flex-col items-center justify-center p-8 text-center'}`}
    >
      {children}
    </div>
  );
};
