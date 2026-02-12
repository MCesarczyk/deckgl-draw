import { Map } from "react-map-gl/maplibre";

import { useEffect, useState } from "react";
import { DeckGL } from '@deck.gl/react';
import {
  EditableGeoJsonLayer,
  DrawLineStringMode,
  DrawPolygonMode,
  FeatureCollection,
} from "@deck.gl-community/editable-layers";
import { Button } from "@/components/ui/button";
import { MapViewState } from "@deck.gl/core";

const INITIAL_VIEW_STATE: MapViewState = {
  longitude: -122.41669,
  latitude: 37.7853,
  zoom: 13,
  pitch: 0,
  bearing: 0,
};

export function GeometryEditor() {
  const [features, setFeatures] = useState<FeatureCollection>({
    type: "FeatureCollection",
    features: [],
  });
  useEffect(() => {
      console.log({features});
  }, [features]);
  const [mode, setMode] = useState(() => undefined);
  const [selectedFeatureIndexes] = useState([]);

  const layer = new EditableGeoJsonLayer({
    data: features,
    mode,
    selectedFeatureIndexes,
    onEdit: ({ updatedData }) => {
      setFeatures(updatedData);
    },
  });

  return (
    <>
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        controller={{
          doubleClickZoom: false,
        }}
        layers={[layer]}
        getCursor={layer.getCursor.bind(layer)}
      >
        <Map mapStyle="https://raw.githubusercontent.com/go2garret/maps/main/src/assets/json/arcgis_hybrid.json" />
      </DeckGL>

      <div className="controls absolute top-4 left-4 z-10 flex gap-2">
        <Button

          className={`${mode === DrawLineStringMode ? "border-2 border-red-900" : ""}`}
          onClick={() => mode === DrawLineStringMode ? setMode(() => undefined) : setMode(() => DrawLineStringMode)}
        >
          Line
        </Button>
        <Button
          className={`${mode === DrawPolygonMode ? "border-2 border-red-900" : ""}`}
          onClick={() => mode === DrawPolygonMode ? setMode(() => undefined) : setMode(() => DrawPolygonMode)}
        >
          Polygon
        </Button>
      </div>
    </>
  );
}
