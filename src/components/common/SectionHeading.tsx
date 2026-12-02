interface SectionHeadingProps {
  children: string;
  className?: string;
}

export function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <h2
      className={`text-center font-bold text-maroon text-[4vw] max-[650px]:text-[1.75rem] ${className}`}
    >
      {children}
    </h2>
  );
}
