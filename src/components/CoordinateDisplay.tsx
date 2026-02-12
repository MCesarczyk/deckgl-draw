import { MapPin, Navigation } from "lucide-react";

interface CoordinateDisplayProps {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch: number;
  bearing: number;
}

const formatCoordinate = (value: number, isLat: boolean): string => {
  const absValue = Math.abs(value);
  const degrees = Math.floor(absValue);
  const minutes = Math.floor((absValue - degrees) * 60);
  const seconds = ((absValue - degrees) * 60 - minutes) * 60;

  const direction = isLat ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W";

  return `${degrees}° ${minutes}' ${seconds.toFixed(1)}" ${direction}`;
};

export const CoordinateDisplay: React.FC<CoordinateDisplayProps> = ({
  longitude,
  latitude,
  zoom,
  pitch,
  bearing,
}) => {
  return (
    <div className="map-overlay-panel absolute bottom-4 left-4 animate-fade-in z-10">
      <div className="flex items-center gap-2 mb-3">
        <MapPin className="h-4 w-4 text-primary" />
        <span className="text-xs font-medium text-foreground">
          Viewport Center
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 coordinate-display">
        <div className="text-muted-foreground">Latitude:</div>
        <div className="text-foreground font-medium">
          {formatCoordinate(latitude, true)}
        </div>

        <div className="text-muted-foreground">Longitude:</div>
        <div className="text-foreground font-medium">
          {formatCoordinate(longitude, false)}
        </div>

        <div className="text-muted-foreground">Decimal:</div>
        <div className="text-foreground font-medium">
          {latitude.toFixed(4)}, {longitude.toFixed(4)}
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <div className="flex items-center gap-4 coordinate-display text-muted-foreground">
          <div className="flex items-center gap-1">
            <Navigation className="h-3 w-3" />
            <span>{bearing.toFixed(0)}°</span>
          </div>
          <div>Pitch: {pitch.toFixed(0)}°</div>
          <div>Scale: 1:{Math.round(591657550.5 / Math.pow(2, zoom))}</div>
        </div>
      </div>
    </div>
  );
};
