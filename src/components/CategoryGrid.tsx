import { Wrench, Zap, BookOpen, Car, Sparkles, ChefHat, Hammer, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "plumber", label: "Plumber", icon: Wrench, gradient: "from-blue-500 to-blue-600", glow: "hsl(217 91% 60% / 0.3)" },
  { id: "electrician", label: "Electrician", icon: Zap, gradient: "from-amber-400 to-orange-500", glow: "hsl(38 92% 55% / 0.3)" },
  { id: "tutor", label: "Tutor", icon: BookOpen, gradient: "from-violet-500 to-purple-600", glow: "hsl(270 80% 60% / 0.3)" },
  { id: "mechanic", label: "Mechanic", icon: Car, gradient: "from-orange-500 to-red-500", glow: "hsl(25 90% 55% / 0.3)" },
  { id: "cleaning", label: "Cleaning", icon: Sparkles, gradient: "from-emerald-400 to-teal-500", glow: "hsl(160 68% 45% / 0.3)" },
  { id: "cooking", label: "Cooking", icon: ChefHat, gradient: "from-rose-400 to-pink-500", glow: "hsl(345 80% 60% / 0.3)" },
  { id: "carpentry", label: "Carpentry", icon: Hammer, gradient: "from-amber-600 to-yellow-700", glow: "hsl(30 80% 45% / 0.3)" },
  { id: "gardening", label: "Gardening", icon: Leaf, gradient: "from-green-500 to-emerald-600", glow: "hsl(140 60% 45% / 0.3)" },
];

interface CategoryGridProps {
  onSelect?: (id: string) => void;
  selected?: string;
  compact?: boolean;
}

export default function CategoryGrid({ onSelect, selected, compact = false }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-4 gap-2.5">
      {(compact ? categories.slice(0, 8) : categories).map(({ id, label, icon: Icon, gradient, glow }, i) => {
        const isSelected = selected === id;
        return (
          <button
            key={id}
            onClick={() => onSelect?.(id)}
            className={cn(
              "flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 group animate-fade-up",
              isSelected
                ? "border-primary shadow-card-hover scale-[1.03]"
                : "border-border hover:border-primary/30 hover:scale-[1.02]"
            )}
            style={{
              animationDelay: `${i * 0.04}s`,
              background: isSelected
                ? "hsl(var(--primary-light))"
                : "hsl(0 0% 100% / 0.65)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: isSelected
                ? "1.5px solid hsl(var(--primary) / 0.6)"
                : "1px solid hsl(var(--border))",
              boxShadow: isSelected
                ? `0 4px 20px ${glow}, 0 2px 8px hsl(0 0% 0% / 0.06)`
                : "0 2px 8px hsl(0 0% 0% / 0.04)",
            }}
          >
            <div
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br text-white transition-transform duration-300 group-hover:scale-110 group-active:scale-95",
                gradient
              )}
              style={{
                boxShadow: `0 4px 12px ${glow}`,
              }}
            >
              <Icon size={18} strokeWidth={2} />
            </div>
            <span className={cn(
              "text-[10px] font-semibold leading-tight text-center transition-colors duration-200",
              isSelected ? "text-primary" : "text-foreground"
            )}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export { categories };
