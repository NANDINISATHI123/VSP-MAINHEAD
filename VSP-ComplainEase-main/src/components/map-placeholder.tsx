import { MapPin } from "lucide-react";

type MapPlaceholderProps = {
    location?: { lat: number; lng: number } | null;
}

export default function MapPlaceholder({ location }: MapPlaceholderProps) {
  return (
    <div className="relative w-full h-48 rounded-lg overflow-hidden bg-muted border">
      {/* Fake map background */}
      <div
        className="absolute inset-0 bg-repeat"
        style={{
          backgroundImage:
            "linear-gradient(45deg, hsl(var(--border)) 25%, transparent 25%), linear-gradient(-45deg, hsl(var(--border)) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, hsl(var(--border)) 75%), linear-gradient(-45deg, transparent 75%, hsl(var(--border)) 75%)",
          backgroundSize: "20px 20px",
          opacity: 0.5,
        }}
      ></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <MapPin className="h-10 w-10 text-destructive drop-shadow-lg" />
           <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-destructive ring-2 ring-background animate-pulse"></div>
        </div>
      </div>
      {location ? (
        <div className="absolute bottom-2 left-2 bg-background/80 px-2 py-1 rounded-md text-xs">
            Lat: {location.lat.toFixed(4)}, Lng: {location.lng.toFixed(4)}
        </div>
      ) : (
        <div className="absolute bottom-2 left-2 bg-background/80 px-2 py-1 rounded-md text-xs">
            Awaiting location...
        </div>
      )}
    </div>
  );
}
