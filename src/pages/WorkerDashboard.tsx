import { useState } from "react";
import { Bell, ToggleLeft, ToggleRight, TrendingUp, Calendar, DollarSign, CheckCircle2, Clock, Star, ChevronRight } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { cn } from "@/lib/utils";

const bookings = [
  { id: "B001", client: "Sarah K.", service: "Pipe Repair", time: "Today, 2:00 PM", status: "upcoming", amount: "$80" },
  { id: "B002", client: "David M.", service: "Drain Cleaning", time: "Today, 4:30 PM", status: "upcoming", amount: "$60" },
  { id: "B003", client: "Aisha R.", service: "Faucet Install", time: "Yesterday, 10 AM", status: "completed", amount: "$65" },
  { id: "B004", client: "Carlos T.", service: "Water Heater", time: "Feb 17, 3 PM", status: "completed", amount: "$140" },
  { id: "B005", client: "Maya P.", service: "Toilet Repair", time: "Feb 15, 11 AM", status: "cancelled", amount: "$50" },
];

const weeklyEarnings = [120, 240, 80, 310, 180, 290, 0];
const days = ["M", "T", "W", "T", "F", "S", "S"];
const maxEarning = Math.max(...weeklyEarnings);

const statusStyle = {
  upcoming: "bg-primary-light text-primary",
  completed: "bg-accent-light text-accent",
  cancelled: "bg-destructive/10 text-destructive",
};

const notifications = [
  { text: "New booking from Sarah K.", time: "5 min ago", read: false },
  { text: "David M. confirmed for 4:30 PM", time: "20 min ago", read: false },
  { text: "You earned $140 from Carlos T.", time: "2 hrs ago", read: true },
];

export default function WorkerDashboard() {
  const [available, setAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState<"bookings" | "earnings" | "notifications">("bookings");

  const totalEarnings = weeklyEarnings.reduce((a, b) => a + b, 0);
  const completedCount = bookings.filter((b) => b.status === "completed").length;

  return (
    <div className="min-h-screen bg-background pb-safe">
      {/* Header */}
      <div className="gradient-hero-bg px-5 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full bg-primary-foreground" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-primary-foreground/70 text-sm">Worker Dashboard</p>
              <h1 className="text-primary-foreground text-xl font-bold mt-0.5">James Okonkwo</h1>
            </div>
            <div className="relative">
              <button className="w-10 h-10 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <Bell size={20} className="text-primary-foreground" />
              </button>
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-destructive text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </div>
          </div>

          {/* Availability Toggle */}
          <button
            onClick={() => setAvailable(!available)}
            className={cn(
              "flex items-center gap-3 w-full p-3 rounded-2xl border transition-all",
              available ? "bg-accent/20 border-accent/40" : "bg-primary-foreground/10 border-primary-foreground/20"
            )}
          >
            {available ? (
              <ToggleRight size={28} className="text-accent" />
            ) : (
              <ToggleLeft size={28} className="text-primary-foreground/50" />
            )}
            <div className="text-left">
              <p className="text-primary-foreground text-sm font-semibold">
                {available ? "Available for Bookings" : "Unavailable"}
              </p>
              <p className="text-primary-foreground/70 text-xs">
                {available ? "Clients can book you now" : "Toggle to go online"}
              </p>
            </div>
          </button>
        </div>
      </div>

      <div className="px-4 -mt-3 space-y-4 animate-slide-up">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "This Week", value: `$${totalEarnings}`, icon: DollarSign, color: "text-primary" },
            { label: "Completed", value: String(completedCount), icon: CheckCircle2, color: "text-accent" },
            { label: "Rating", value: "4.9", icon: Star, color: "text-yellow-500" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card-base p-3 text-center">
              <Icon size={18} className={cn("mx-auto mb-1", color)} />
              <p className="text-lg font-bold text-foreground">{value}</p>
              <p className="text-[11px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted rounded-2xl p-1">
          {(["bookings", "earnings", "notifications"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-xs font-medium rounded-xl capitalize transition-all",
                activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "bookings" && (
          <div className="space-y-3 animate-fade-in">
            {bookings.map((b) => (
              <div key={b.id} className="card-base p-4 flex items-center gap-3">
                <div className={cn("w-2 h-10 rounded-full", b.status === "upcoming" ? "bg-primary" : b.status === "completed" ? "bg-accent" : "bg-destructive")} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-foreground">{b.client}</p>
                    <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full capitalize", statusStyle[b.status as keyof typeof statusStyle])}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{b.service}</p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Clock size={10} /> {b.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">{b.amount}</p>
                  <ChevronRight size={16} className="text-muted-foreground ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "earnings" && (
          <div className="space-y-4 animate-fade-in">
            {/* Weekly chart */}
            <div className="card-base p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-foreground">Weekly Earnings</h3>
                <div className="flex items-center gap-1 text-accent text-sm font-semibold">
                  <TrendingUp size={14} />
                  +24%
                </div>
              </div>
              <div className="flex items-end gap-2 h-28">
                {weeklyEarnings.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg earnings-bar min-h-1"
                      style={{
                        height: `${maxEarning > 0 ? (val / maxEarning) * 100 : 0}%`,
                        opacity: val === 0 ? 0.15 : 1,
                      }}
                    />
                    <span className="text-[11px] text-muted-foreground">{days[i]}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-3 pt-3 border-t border-border">
                <div>
                  <p className="text-xs text-muted-foreground">This week</p>
                  <p className="text-lg font-bold text-foreground">${totalEarnings}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Last week</p>
                  <p className="text-lg font-bold text-muted-foreground">$890</p>
                </div>
              </div>
            </div>

            {/* Monthly */}
            <div className="card-base p-4 gradient-card-bg">
              <p className="text-xs text-muted-foreground mb-1">Monthly Total</p>
              <p className="text-3xl font-bold text-foreground">$3,420</p>
              <p className="text-xs text-accent font-medium mt-1 flex items-center gap-1">
                <TrendingUp size={12} /> +18% vs last month
              </p>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-3 animate-fade-in">
            {notifications.map((n, i) => (
              <div key={i} className={cn("card-base p-4 flex items-start gap-3", !n.read && "border-primary/30 bg-primary-light")}>
                <div className={cn("w-2 h-2 rounded-full mt-1.5 flex-shrink-0", n.read ? "bg-muted-foreground" : "bg-primary")} />
                <div className="flex-1">
                  <p className={cn("text-sm", n.read ? "text-muted-foreground" : "text-foreground font-medium")}>{n.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="h-4" />
      </div>

      <BottomNav />
    </div>
  );
}
