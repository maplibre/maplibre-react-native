import { Layer, Map } from "@maplibre/maplibre-react-native";
import { useState } from "react";

import { ButtonGroup } from "@/components/ButtonGroup";
import { MapSafeAreaView } from "@/components/MapSafeAreaView";
import { MAPLIBRE_DEMO_STYLE } from "@/constants/MAPLIBRE_DEMO_STYLE";
import { OSM_VECTOR_STYLE } from "@/constants/OSM_VECTOR_STYLE";

const STYLES = [
  { label: "MapLibre Demo", mapStyle: MAPLIBRE_DEMO_STYLE },
  { label: "OSM Vector", mapStyle: OSM_VECTOR_STYLE },
] as const;

export function SwitchStyle() {
  const [styleIndex, setStyleIndex] = useState(0);

  return (
    <MapSafeAreaView>
      <Map mapStyle={STYLES[styleIndex]!.mapStyle}>
        <Layer
          type="background"
          id="switch-style-tint"
          paint={{ "background-color": "red", "background-opacity": 0.3 }}
        />
      </Map>

      <ButtonGroup
        value={styleIndex}
        options={STYLES.map((style) => style.label)}
        onPress={setStyleIndex}
      />
    </MapSafeAreaView>
  );
}
