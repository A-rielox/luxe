import type { Property } from "@/data/properties";
import { FavoriteIcon, BedIcon, BathIcon, AreaIcon } from "@/components/icons";

export function PropertyCard({ property }: { property: Property }) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(property.price);

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={property.imageUrl}
        />
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic">
          <FavoriteIcon className="w-5 h-5" />
        </button>
        {property.badge && (
          <div
            className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded ${
              property.badgeColor === "mosque" ? "bg-mosque/90" : "bg-nordic/90"
            }`}
          >
            {property.badge}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <h3 className="font-bold text-lg text-nordic">
            {formattedPrice}
            {property.period && (
              <span className="text-sm font-normal text-nordic-muted">
                /mo
              </span>
            )}
          </h3>
        </div>
        <h4 className="text-nordic font-medium truncate mb-1">
          {property.title}
        </h4>
        <p className="text-nordic-muted text-xs mb-4">{property.location}</p>
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <BedIcon className="w-4 h-4 text-mosque/80" /> {property.beds}
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <BathIcon className="w-4 h-4 text-mosque/80" /> {property.baths}
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <AreaIcon className="w-4 h-4 text-mosque/80" /> {property.sqft}m²
          </div>
        </div>
      </div>
    </article>
  );
}
