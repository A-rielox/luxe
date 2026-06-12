"use client";

import { SearchIcon, TuneIcon } from "@/components/icons";

const categories = ["All", "House", "Apartment", "Villa", "Penthouse"] as const;

export function SearchBar() {
  return (
    <div className="space-y-6">
      <div className="relative group max-w-2xl mx-auto">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="text-nordic-muted w-6 h-6 group-focus-within:text-mosque transition-colors" />
        </div>
        <input
          className="block w-full pl-12 pr-28 py-4 rounded-xl border-none bg-white text-nordic shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-lg"
          placeholder="Search by city, neighborhood, or address..."
          type="text"
        />
        <button className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
          Search
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scrollbar py-2 px-4 -mx-4">
        {categories.map((category) => (
          <button
            key={category}
            className={
              category === "All"
                ? "whitespace-nowrap px-5 py-2 rounded-full bg-nordic text-white text-sm font-medium shadow-lg shadow-nordic/10 transition-transform hover:-translate-y-0.5"
                : "whitespace-nowrap px-5 py-2 rounded-full bg-white border border-nordic/5 text-nordic-muted hover:text-nordic hover:border-mosque/50 text-sm font-medium transition-all hover:bg-mosque/5"
            }
          >
            {category}
          </button>
        ))}
        <div className="w-px h-6 bg-nordic/10 mx-2" />
        <button className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic font-medium text-sm hover:bg-black/5 transition-colors">
          <TuneIcon className="w-4 h-4" /> Filters
        </button>
      </div>
    </div>
  );
}
