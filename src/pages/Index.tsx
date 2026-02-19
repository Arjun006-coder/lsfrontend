import { useState } from "react";
import { Bell, MapPin, Search, ChevronRight, Filter, TrendingUp } from "lucide-react";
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
      {/* Header */}
      <div className="gradient-hero-bg px-5 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-8 -right-8 w-48 h-48 rounded-full bg-primary-foreground" />
          <div className="absolute bottom-0 left-16 w-32 h-32 rounded-full bg-primary-foreground" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-primary-foreground/70 text-sm font-medium">Good morning 👋</p>
              <h1 className="text-primary-foreground text-2xl font-bold mt-0.5">LocalServe</h1>
            </div>
            <button className="relative w-10 h-10 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
              <Bell size={20} className="text-primary-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent border border-primary" />
            </button>
          </div>

          {/* Location Bar */}
          <button className="flex items-center gap-2 bg-primary-foreground/20 rounded-2xl px-4 py-2.5 mb-4 w-full">
            <MapPin size={16} className="text-accent animate-pulse-dot" />
            <span className="text-primary-foreground/90 text-sm font-medium flex-1 text-left">Brooklyn, NY 11201</span>
            <ChevronRight size={16} className="text-primary-foreground/60" />
          </button>

          {/* Search */}
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="What service do you need?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => navigate("/search")}
              className="w-full bg-card rounded-2xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground outline-none border-0 font-medium"
              style={{ boxShadow: "var(--shadow-card)" }}
            />
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-5 animate-slide-up">
        {/* Map Preview */}
        <div className="card-base overflow-hidden">
          <div className="relative h-40">
            <img src={heroMap} alt="Nearby services map" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            {/* Map pins */}
            <div className="absolute top-6 left-1/4">
              <div className="map-pin text-xs">$45</div>
            </div>
            <div className="absolute top-10 right-1/3">
              <div className="map-pin text-xs">$30</div>
            </div>
            <div className="absolute bottom-12 left-1/2">
              <div className="map-pin text-xs">$55</div>
            </div>
            <div className="absolute inset-0 flex items-end p-3">
              <button
                onClick={() => navigate("/search")}
                className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1"
                style={{ boxShadow: "var(--shadow-fab)" }}
              >
                <Filter size={12} />
                View All on Map
              </button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Services</h2>
            <button className="text-xs text-primary font-semibold flex items-center gap-0.5">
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
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} className="text-primary" />
              <h2 className="section-title">Recent</h2>
            </div>
            <div className="flex gap-2 flex-wrap">
              {recentSearches.map((s) => (
                <button
                  key={s}
                  onClick={() => navigate("/search")}
                  className="chip"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Top Rated Providers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Top Rated Near You</h2>
            <button
              onClick={() => navigate("/search")}
              className="text-xs text-primary font-semibold flex items-center gap-0.5"
            >
              See all <ChevronRight size={14} />
            </button>
          </div>
          {/* Horizontal scroll carousel */}
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {mockProviders.slice(0, 4).map((provider) => (
              <div key={provider.id} className="flex-shrink-0 w-56">
                <ProviderCard provider={provider} compact />
              </div>
            ))}
          </div>
        </div>

        {/* All Nearby */}
        <div>
          <h2 className="section-title mb-3">Nearby Providers</h2>
          <div className="space-y-3">
            {mockProviders.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        </div>

        <div className="h-4" />
      </div>

      <BottomNav />
    </div>
  );
}
