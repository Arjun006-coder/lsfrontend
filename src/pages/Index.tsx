import { useState } from "react";
import { Bell, MapPin, Search, ChevronRight, Filter, TrendingUp, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CategoryGrid from "@/components/CategoryGrid";
import ProviderCard from "@/components/ProviderCard";
import BottomNav from "@/components/BottomNav";
import { mockProviders } from "@/data/mockProviders";
import heroMap from "@/assets/hero-map.png";

const recentSearches = ["Plumber near me", "House cleaning", "Math tutor"];

export default function Index() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  return (
    <div className="min-h-screen bg-background pb-safe">
      {/* Ambient mesh background */}
      <div className="fixed inset-0 pointer-events-none z-0 mesh-bg opacity-60" />

      {/* Header */}
      <div className="gradient-hero-bg px-5 pt-14 pb-10 relative overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-primary-foreground/10 blur-3xl animate-float" />
        <div className="absolute -bottom-8 left-8 w-48 h-48 rounded-full bg-accent/20 blur-2xl animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-primary-foreground/5 blur-3xl rounded-full" />

        <div className="relative z-10 animate-fade-up">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={14} className="text-accent" />
                <p className="text-primary-foreground/75 text-sm font-medium tracking-wide">Good morning 👋</p>
              </div>
              <h1 className="text-primary-foreground text-3xl font-black tracking-tight">LocalServe</h1>
            </div>
            <button className="relative w-11 h-11 rounded-2xl glass flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
              <Bell size={20} className="text-primary-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent animate-pulse-dot border border-primary" />
            </button>
          </div>

          {/* Location Bar */}
          <button className="flex items-center gap-2 glass rounded-2xl px-4 py-3 mb-4 w-full transition-all hover:scale-[1.01] active:scale-[0.99] glass-inset">
            <div className="w-6 h-6 rounded-full bg-accent/30 flex items-center justify-center">
              <MapPin size={13} className="text-accent animate-pulse-dot" />
            </div>
            <span className="text-primary-foreground/90 text-sm font-semibold flex-1 text-left">Brooklyn, NY 11201</span>
            <div className="w-5 h-5 rounded-full glass flex items-center justify-center">
              <ChevronRight size={12} className="text-primary-foreground/70" />
            </div>
          </button>

          {/* Search */}
          <div className="relative">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground z-10" />
            <input
              type="text"
              placeholder="What service do you need?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => navigate("/search")}
              className="w-full rounded-2xl pl-11 pr-4 py-4 text-sm text-foreground placeholder:text-muted-foreground outline-none border-0 font-semibold"
              style={{
                background: "hsl(0 0% 100% / 0.88)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxShadow: "0 4px 24px hsl(0 0% 0% / 0.12), inset 0 1px 0 hsl(0 0% 100% / 0.8)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Floating stats pills */}
      <div className="px-4 -mt-5 flex gap-2 relative z-10 animate-slide-up">
        {[
          { label: "Providers", value: "240+" },
          { label: "Services", value: "12" },
          { label: "Avg Rating", value: "4.8★" },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="flex-1 glass-card py-2.5 px-3 text-center"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <p className="text-sm font-black text-foreground">{stat.value}</p>
            <p className="text-[10px] text-muted-foreground font-medium mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="px-4 mt-5 space-y-6 relative z-10">
        {/* Map Preview */}
        <div className="glass-card overflow-hidden animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="relative h-44">
            <img src={heroMap} alt="Nearby services map" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            {/* Glass map pins */}
            <div className="absolute top-5 left-1/4 animate-float" style={{ animationDelay: "0s" }}>
              <div className="map-pin text-[11px] font-black">$45</div>
            </div>
            <div className="absolute top-9 right-1/3 animate-float" style={{ animationDelay: "0.8s" }}>
              <div className="map-pin text-[11px] font-black">$30</div>
            </div>
            <div className="absolute bottom-14 left-1/2 animate-float" style={{ animationDelay: "1.6s" }}>
              <div className="map-pin text-[11px] font-black">$55</div>
            </div>
            <div className="absolute inset-0 flex items-end p-3">
              <button
                onClick={() => navigate("/search")}
                className="glass text-primary-foreground text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                style={{ background: "hsl(224 76% 52% / 0.85)" }}
              >
                <Filter size={12} />
                View All on Map
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="animate-fade-up" style={{ animationDelay: "0.15s" }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Services</h2>
            <button className="text-xs text-primary font-bold flex items-center gap-0.5 hover:gap-1.5 transition-all">
              All <ChevronRight size={14} />
            </button>
          </div>
          <CategoryGrid
            selected={selectedCategory}
            onSelect={(id) => {
              setSelectedCategory(id);
              navigate("/search");
            }}
            compact
          />
        </div>

        {/* Recent Searches */}
        {recentSearches.length > 0 && (
          <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-primary-light flex items-center justify-center">
                <TrendingUp size={13} className="text-primary" />
              </div>
              <h2 className="section-title">Recent</h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {recentSearches.map((s, i) => (
                <button
                  key={s}
                  onClick={() => navigate("/search")}
                  className="chip animate-scale-in"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Top Rated Providers */}
        <div className="animate-fade-up" style={{ animationDelay: "0.25s" }}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Top Rated Near You</h2>
            <button
              onClick={() => navigate("/search")}
              className="text-xs text-primary font-bold flex items-center gap-0.5 hover:gap-1.5 transition-all"
            >
              See all <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
            {mockProviders.slice(0, 4).map((provider, i) => (
              <div
                key={provider.id}
                className="flex-shrink-0 w-60 animate-slide-in-left"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <ProviderCard provider={provider} compact />
              </div>
            ))}
          </div>
        </div>

        {/* All Nearby */}
        <div className="animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="section-title mb-3">Nearby Providers</h2>
          <div className="space-y-3">
            {mockProviders.map((provider, i) => (
              <div
                key={provider.id}
                className="animate-fade-up"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <ProviderCard provider={provider} />
              </div>
            ))}
          </div>
        </div>

        <div className="h-4" />
      </div>

      <BottomNav />
    </div>
  );
}
