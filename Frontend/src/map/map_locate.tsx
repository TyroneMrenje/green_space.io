
import  { Marker,Popup} from "react-leaflet";
import { useState } from "react";
import { useMapEvents } from "react-leaflet";
import { LatLng} from "leaflet";


function LocationMarker() {

 
  const [position, setPosition] = useState<LatLng | null>(null)
  const map = useMapEvents({
    click() {
      map.locate()
    },
    locationfound(e) {
      setPosition(e.latlng)
     const zooming= map.getZoom() +5;
      map.flyTo(e.latlng, zooming, {animate:true})
    },
  })

  return position === null ? null : (
    <Marker position={position}>
      <Popup>You are here</Popup>
    </Marker>
  )
}

export default LocationMarker;