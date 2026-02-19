import { useState } from "react";
import { ArrowLeft, Search, SlidersHorizontal, Map, List, MapPin, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ProviderCard from "@/components/ProviderCard";
import CategoryGrid from "@/components/CategoryGrid";
import BottomNav from "@/components/BottomNav";
import StarRating from "@/components/StarRating";
import { mockProviders } from "@/data/mockProviders";
import { cn } from "@/lib/utils";
import heroMap from "@/assets/hero-map.png";

const priceFilters = ["Any", "$0–$30", "$30–$60", "$60+"];
const distanceFilters = ["0.5 mi", "1 mi", "5 mi", "Any"];

export default function SearchPage() {
  const navigate = useNavigate();
  const [view, setView] = useState<"list" | "map">("list");
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("Any");
  const [distFilter, setDistFilter] = useState("Any");
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = mockProviders.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.category.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-safe">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-30 px-4 pt-12 pb-3" style={{ boxShadow: "var(--shadow-card)" }}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate("/")} className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
            <ArrowLeft size={18} />
          </button>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services, providers..."
              className="input-search pl-10 pr-10 py-2.5 text-sm"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3.5 top-1/2 -translate-y-1/2">
                <X size={14} className="text-muted-foreground" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center transition-colors",
              showFilters ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
            )}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="pb-3 space-y-3 animate-slide-up">
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">Price Range</p>
              <div className="flex gap-2">
                {priceFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setPriceFilter(f)}
                    className={cn("chip", priceFilter === f && "active")}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">Distance</p>
              <div className="flex gap-2">
                {distanceFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setDistFilter(f)}
                    className={cn("chip", distFilter === f && "active")}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium mb-2">Min Rating</p>
              <StarRating rating={minRating || 4} count={undefined} size={18} />
            </div>
          </div>
        )}

        {/* View toggle */}
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground flex-1">{filtered.length} results found</p>
          <div className="flex bg-muted rounded-xl p-1">
            <button
              onClick={() => setView("list")}
              className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all", view === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground")}
            >
              <List size={14} /> List
            </button>
            <button
              onClick={() => setView("map")}
              className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all", view === "map" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground")}
            >
              <Map size={14} /> Map
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4">
        {view === "map" ? (
          <div className="space-y-4">
            {/* Map view */}
            <div className="card-base overflow-hidden h-72 relative">
              <img src={heroMap} alt="Map" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              {/* Simulated pins */}
              {mockProviders.map((p, i) => (
                <div
                  key={p.id}
                  className="absolute"
                  style={{
                    left: `${20 + i * 18}%`,
                    top: `${20 + (i % 3) * 22}%`,
                  }}
                >
                  <div className="map-pin text-[10px] whitespace-nowrap">
                    {p.price.split("/")[0]}
                  </div>
                </div>
              ))}
            </div>
            {/* Provider list below map */}
            <div className="space-y-3">
              {filtered.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3 animate-fade-in">
            {/* Category quick filter */}
            <div className="overflow-x-auto hide-scrollbar">
              <CategoryGrid compact onSelect={() => {}} />
            </div>
            <div className="space-y-3 mt-2">
              {filtered.map((p) => (
                <ProviderCard key={p.id} provider={p} />
              ))}
            </div>
          </div>
        )}
        <div className="h-4" />
      </div>

      {/* Compare CTA */}
      <div className="fixed bottom-20 right-4 z-40">
        <button
          onClick={() => navigate("/compare")}
          className="btn-primary flex items-center gap-2 text-sm py-2.5 px-4"
        >
          Compare Providers
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
