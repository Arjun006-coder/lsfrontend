import { Wrench, Zap, BookOpen, Car, Sparkles, ChefHat, Hammer, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "plumber", label: "Plumber", icon: Wrench, color: "bg-blue-100 text-blue-600" },
  { id: "electrician", label: "Electrician", icon: Zap, color: "bg-yellow-100 text-yellow-600" },
  { id: "tutor", label: "Tutor", icon: BookOpen, color: "bg-purple-100 text-purple-600" },
  { id: "mechanic", label: "Mechanic", icon: Car, color: "bg-orange-100 text-orange-600" },
  { id: "cleaning", label: "Cleaning", icon: Sparkles, color: "bg-accent-light text-accent" },
  { id: "cooking", label: "Cooking", icon: ChefHat, color: "bg-rose-100 text-rose-600" },
  { id: "carpentry", label: "Carpentry", icon: Hammer, color: "bg-amber-100 text-amber-700" },
  { id: "gardening", label: "Gardening", icon: Leaf, color: "bg-green-100 text-green-600" },
];

interface CategoryGridProps {
  onSelect?: (id: string) => void;
  selected?: string;
  compact?: boolean;
}

export default function CategoryGrid({ onSelect, selected, compact = false }: CategoryGridProps) {
  return (
    <div className={cn("grid gap-3", compact ? "grid-cols-4" : "grid-cols-4")}>
      {(compact ? categories.slice(0, 8) : categories).map(({ id, label, icon: Icon, color }) => (
        <button
          key={id}
          onClick={() => onSelect?.(id)}
          className={cn(
            "flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all duration-200",
            selected === id
              ? "border-primary bg-primary-light shadow-card"
              : "border-border bg-card hover:border-primary/30 hover:bg-muted"
          )}
        >
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", color)}>
            <Icon size={20} />
          </div>
          <span className={cn(
            "text-[11px] font-medium leading-tight text-center",
            selected === id ? "text-primary" : "text-foreground"
          )}>
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}

export { categories };
