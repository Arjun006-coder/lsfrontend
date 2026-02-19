import { Home, Search, User, Calendar, BarChart2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Search, label: "Search", path: "/search" },
  { icon: Calendar, label: "Bookings", path: "/booking" },
  { icon: User, label: "Profile", path: "/provider" },
  { icon: BarChart2, label: "Dashboard", path: "/dashboard" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className="bottom-nav z-50">
      <div className="flex items-center justify-around px-2 py-2 pb-safe-bottom">
        {navItems.map(({ icon: Icon, label, path }, i) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl transition-all duration-300",
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div
                className={cn(
                  "p-2 rounded-xl transition-all duration-300",
                  active
                    ? "text-primary"
                    : "hover:bg-muted"
                )}
                style={active ? {
                  background: "hsl(var(--primary-light))",
                  boxShadow: "0 2px 12px hsl(var(--primary) / 0.2)",
                } : {}}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.5 : 1.8}
                  className={cn("transition-transform duration-300", active && "scale-110")}
                />
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-all duration-300",
                active && "font-bold text-primary"
              )}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
