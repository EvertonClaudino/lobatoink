import { cn } from "@/lib/utils";

export function SectionTitle({
  children,
  id,
  className,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-serif text-4xl leading-tight font-medium sm:text-5xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}
