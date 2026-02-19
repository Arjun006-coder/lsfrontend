import { useState } from "react";
import { ArrowLeft, CheckCircle2, MapPin, Clock, Star, MessageCircle, Share2, ChevronRight, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BottomNav from "@/components/BottomNav";
import StarRating from "@/components/StarRating";
import { mockProviders } from "@/data/mockProviders";
import { cn } from "@/lib/utils";

const services = [
  { name: "Emergency Pipe Repair", price: "$80–$150", time: "1–2 hrs" },
  { name: "Faucet Installation", price: "$45–$90", time: "1 hr" },
  { name: "Water Heater Service", price: "$120–$200", time: "2–3 hrs" },
  { name: "Drain Cleaning", price: "$60–$100", time: "1 hr" },
  { name: "Toilet Repair", price: "$50–$80", time: "30–60 min" },
];

const reviews = [
  { name: "Emily R.", rating: 5, text: "James was punctual and professional. Fixed our burst pipe in under an hour!", date: "2 days ago" },
  { name: "Carlos M.", rating: 5, text: "Excellent work, very clean and explained everything clearly.", date: "1 week ago" },
  { name: "Aisha K.", rating: 4, text: "Good service, slightly late but communicated well.", date: "2 weeks ago" },
];

const calendarDays = ["M", "T", "W", "T", "F", "S", "S"];
const availability = [true, true, false, true, true, true, false];

export default function ProviderProfile() {
  const navigate = useNavigate();
  const provider = mockProviders[0];
  const [activeTab, setActiveTab] = useState<"services" | "reviews" | "about">("services");

  return (
    <div className="min-h-screen bg-background pb-safe">
      {/* Hero */}
      <div className="gradient-hero-bg px-5 pt-12 pb-6 relative">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-xl bg-primary-foreground/20 flex items-center justify-center"
          >
            <ArrowLeft size={18} className="text-primary-foreground" />
          </button>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <Share2 size={16} className="text-primary-foreground" />
            </button>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="relative">
            <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center text-2xl font-bold text-primary-foreground", provider.color)}>
              {provider.initials}
            </div>
            <span className="badge-online absolute -bottom-1 -right-1 w-4 h-4 border-2 border-card" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-primary-foreground text-xl font-bold">{provider.name}</h1>
              <CheckCircle2 size={18} className="text-accent" />
            </div>
            <p className="text-primary-foreground/80 text-sm mb-2">{provider.category}</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star size={14} className="text-yellow-300 fill-current" />
                <span className="text-primary-foreground text-sm font-semibold">{provider.rating}</span>
                <span className="text-primary-foreground/70 text-xs">({provider.reviews})</span>
              </div>
              <span className="text-primary-foreground/60 text-xs">•</span>
              <span className="text-primary-foreground/80 text-xs flex items-center gap-1">
                <MapPin size={11} /> {provider.distance}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          {[
            { label: "Jobs Done", value: String(provider.completedJobs) },
            { label: "Response", value: provider.responseTime },
            { label: "Rate", value: provider.price },
          ].map(({ label, value }) => (
            <div key={label} className="bg-primary-foreground/15 rounded-2xl p-3 text-center">
              <p className="text-primary-foreground text-base font-bold">{value}</p>
              <p className="text-primary-foreground/70 text-[11px]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-3 space-y-4 animate-slide-up">
        {/* Trust badges */}
        <div className="card-base p-4 flex items-center gap-3">
          <Shield size={20} className="text-accent" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">Background Verified</p>
            <p className="text-xs text-muted-foreground">ID & license checked by LocalServe</p>
          </div>
          <CheckCircle2 size={18} className="text-accent" />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted rounded-2xl p-1">
          {(["services", "reviews", "about"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-xl capitalize transition-all",
                activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "services" && (
          <div className="space-y-3 animate-fade-in">
            {services.map((s) => (
              <div key={s.name} className="card-base p-4 flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{s.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                    <Clock size={11} /> {s.time}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-primary">{s.price}</p>
                  <ChevronRight size={16} className="text-muted-foreground ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-3 animate-fade-in">
            <div className="card-base p-4 text-center gradient-card-bg">
              <p className="text-4xl font-bold text-foreground">{provider.rating}</p>
              <StarRating rating={provider.rating} count={provider.reviews} className="justify-center mt-2" size={18} />
            </div>
            {reviews.map((r) => (
              <div key={r.name} className="card-base p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-primary-light text-primary text-xs font-bold flex items-center justify-center">
                      {r.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <span className="text-sm font-semibold text-foreground">{r.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{r.date}</span>
                </div>
                <StarRating rating={r.rating} size={12} />
                <p className="text-sm text-foreground/80 mt-2 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-3 animate-fade-in">
            <div className="card-base p-4">
              <h3 className="text-sm font-semibold text-foreground mb-2">About</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{provider.bio}</p>
            </div>
            {/* Availability Calendar */}
            <div className="card-base p-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">This Week</h3>
              <div className="grid grid-cols-7 gap-1.5">
                {calendarDays.map((day, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5">
                    <span className="text-[11px] text-muted-foreground font-medium">{day}</span>
                    <div className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center text-xs font-semibold",
                      availability[i]
                        ? "bg-accent-light text-accent"
                        : "bg-destructive/10 text-destructive"
                    )}>
                      {i + 19}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="h-4" />
      </div>

      {/* Book Button */}
      <div className="fixed bottom-20 left-4 right-4 z-40">
        <button
          onClick={() => navigate("/booking")}
          className="btn-primary w-full text-base py-4 flex items-center justify-center gap-2"
        >
          <MessageCircle size={18} />
          Book Now · {provider.price}
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
