import { useState } from "react";
import { Bell, ToggleLeft, ToggleRight, TrendingUp, Calendar, DollarSign, CheckCircle2, Clock, Star, ChevronRight, Sparkles } from "lucide-react";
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
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-background pb-safe">
      <div className="fixed inset-0 pointer-events-none z-0 mesh-bg opacity-50" />

      {/* Header */}
      <div className="gradient-hero-bg px-5 pt-12 pb-10 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-primary-foreground/10 blur-3xl animate-float" />
        <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-accent/15 blur-2xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5 animate-fade-up">
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <Sparkles size={13} className="text-accent" />
                <p className="text-primary-foreground/75 text-sm font-medium">Worker Dashboard</p>
              </div>
              <h1 className="text-primary-foreground text-2xl font-black tracking-tight">James Okonkwo</h1>
            </div>
            <div className="relative">
              <button className="w-11 h-11 rounded-2xl glass flex items-center justify-center transition-all hover:scale-105 active:scale-95">
                <Bell size={20} className="text-primary-foreground" />
              </button>
              {unreadCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-primary-foreground text-[10px] font-black flex items-center justify-center animate-bounce-in"
                  style={{ background: "hsl(var(--destructive))" }}
                >
                  {unreadCount}
                </span>
              )}
            </div>
          </div>

          {/* Availability Toggle */}
          <button
            onClick={() => setAvailable(!available)}
            className="flex items-center gap-3 w-full p-3.5 rounded-2xl border transition-all duration-300 animate-fade-up glass-inset"
            style={available ? {
              background: "hsl(158 68% 42% / 0.2)",
              borderColor: "hsl(158 68% 42% / 0.5)",
            } : {
              background: "hsl(0 0% 100% / 0.1)",
              borderColor: "hsl(0 0% 100% / 0.2)",
            }}
          >
            {available ? (
              <ToggleRight size={28} className="text-accent flex-shrink-0" />
            ) : (
              <ToggleLeft size={28} className="text-primary-foreground/50 flex-shrink-0" />
            )}
            <div className="text-left flex-1">
              <p className="text-primary-foreground text-sm font-bold">
                {available ? "Available for Bookings" : "Unavailable"}
              </p>
              <p className="text-primary-foreground/70 text-xs font-medium">
                {available ? "Clients can book you now" : "Toggle to go online"}
              </p>
            </div>
            <div
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: available ? "hsl(var(--accent))" : "hsl(var(--muted-foreground))" }}
            />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-4 relative z-10 animate-slide-up">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "This Week", value: `$${totalEarnings}`, icon: DollarSign, color: "text-primary", bg: "hsl(var(--primary-light))" },
            { label: "Completed", value: String(completedCount), icon: CheckCircle2, color: "text-accent", bg: "hsl(var(--accent-light))" },
            { label: "Rating", value: "4.9★", icon: Star, color: "text-yellow-500", bg: "hsl(38 92% 95%)" },
          ].map(({ label, value, icon: Icon, color, bg }, i) => (
            <div
              key={label}
              className="glass-card p-3 text-center animate-scale-in"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div
                className="w-8 h-8 rounded-xl mx-auto mb-2 flex items-center justify-center"
                style={{ background: bg }}
              >
                <Icon size={15} className={color} />
              </div>
              <p className="text-base font-black text-foreground">{value}</p>
              <p className="text-[10px] text-muted-foreground font-medium mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-2xl"
          style={{
            background: "hsl(0 0% 100% / 0.6)",
            backdropFilter: "blur(12px)",
            border: "1px solid hsl(var(--border))",
          }}
        >
          {(["bookings", "earnings", "notifications"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2.5 text-[11px] font-bold rounded-xl capitalize transition-all duration-250 relative",
                activeTab !== tab && "text-muted-foreground hover:text-foreground"
              )}
              style={activeTab === tab ? {
                background: "hsl(var(--primary))",
                color: "hsl(var(--primary-foreground))",
                boxShadow: "0 4px 16px hsl(var(--primary) / 0.35)",
              } : {}}
            >
              {tab}
              {tab === "notifications" && unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-primary-foreground text-[9px] font-black flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {activeTab === "bookings" && (
          <div className="space-y-2.5 animate-fade-in">
            {bookings.map((b, i) => (
              <div
                key={b.id}
                className="glass-card p-4 flex items-center gap-3 animate-fade-up"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div
                  className="w-2 h-12 rounded-full flex-shrink-0"
                  style={{
                    background: b.status === "upcoming"
                      ? "hsl(var(--primary))"
                      : b.status === "completed"
                      ? "hsl(var(--accent))"
                      : "hsl(var(--destructive))",
                    boxShadow: b.status === "upcoming"
                      ? "0 0 8px hsl(var(--primary) / 0.5)"
                      : b.status === "completed"
                      ? "0 0 8px hsl(var(--accent) / 0.5)"
                      : "0 0 8px hsl(var(--destructive) / 0.5)",
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-bold text-foreground truncate">{b.client}</p>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full capitalize flex-shrink-0"
                      style={b.status === "upcoming" ? {
                        background: "hsl(var(--primary-light))",
                        color: "hsl(var(--primary))",
                      } : b.status === "completed" ? {
                        background: "hsl(var(--accent-light))",
                        color: "hsl(var(--accent))",
                      } : {
                        background: "hsl(var(--destructive) / 0.1)",
                        color: "hsl(var(--destructive))",
                      }}
                    >
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground font-medium">{b.service}</p>
                  <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Clock size={10} /> {b.time}
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-black text-foreground">{b.amount}</p>
                  <ChevronRight size={15} className="text-muted-foreground ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "earnings" && (
          <div className="space-y-4 animate-fade-in">
            <div className="glass-card p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-bold text-foreground">Weekly Earnings</h3>
                <div
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{ background: "hsl(var(--accent-light))", color: "hsl(var(--accent))" }}
                >
                  <TrendingUp size={12} />
                  +24%
                </div>
              </div>
              <div className="flex items-end gap-1.5 h-32">
                {weeklyEarnings.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      className="w-full rounded-t-xl earnings-bar relative overflow-hidden transition-all duration-500"
                      style={{
                        height: `${maxEarning > 0 ? (val / maxEarning) * 100 : 0}%`,
                        minHeight: val > 0 ? "4px" : "0",
                        opacity: val === 0 ? 0.12 : 1,
                        animationDelay: `${i * 0.1}s`,
                        boxShadow: val > 0 ? "0 4px 12px hsl(224 76% 52% / 0.3)" : "none",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                    </div>
                    <span className="text-[10px] text-muted-foreground font-semibold">{days[i]}</span>
                  </div>
                ))}
              </div>
              <div
                className="flex justify-between mt-4 pt-4"
                style={{ borderTop: "1.5px dashed hsl(var(--border))" }}
              >
                <div>
                  <p className="text-xs text-muted-foreground font-medium">This week</p>
                  <p className="text-xl font-black text-foreground">${totalEarnings}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground font-medium">Last week</p>
                  <p className="text-xl font-black text-muted-foreground">$890</p>
                </div>
              </div>
            </div>

            <div
              className="glass-card p-5"
              style={{ background: "var(--gradient-card)" }}
            >
              <p className="text-xs text-muted-foreground font-medium mb-1">Monthly Total</p>
              <p className="text-4xl font-black text-foreground tracking-tight">$3,420</p>
              <p className="text-xs text-accent font-bold mt-2 flex items-center gap-1.5">
                <TrendingUp size={13} /> +18% vs last month
              </p>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-2.5 animate-fade-in">
            {notifications.map((n, i) => (
              <div
                key={i}
                className="glass-card p-4 flex items-start gap-3 animate-fade-up"
                style={{
                  animationDelay: `${i * 0.07}s`,
                  borderColor: !n.read ? "hsl(var(--primary) / 0.35)" : undefined,
                  background: !n.read ? "hsl(var(--primary-light))" : undefined,
                }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{
                    background: n.read ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))",
                    boxShadow: !n.read ? "0 0 8px hsl(var(--primary) / 0.5)" : "none",
                  }}
                />
                <div className="flex-1">
                  <p className={cn("text-sm font-medium leading-snug", n.read ? "text-muted-foreground" : "text-foreground font-bold")}>
                    {n.text}
                  </p>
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
