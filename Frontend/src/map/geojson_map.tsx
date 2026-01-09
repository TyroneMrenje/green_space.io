import { useState } from "react";
import  { MapContainer,TileLayer,Popup,Circle} from "react-leaflet";
import "../styles.css"
import "leaflet/dist/leaflet.css";


function FetchGeojson(){
    
    type OverPassNode = {
      type: "node";
      id: number;
      lat: number;
      lon: number;
      tags?: Record<string, string>;
    };

    const [countyName, setCountyName] = useState<string>("");
    const [geoData, setgeoData] = useState<{ elements: OverPassNode[] }>({ elements: [] });

    const geoDataFeature: OverPassNode[] = geoData?.elements?.filter((el) => el.type === "node") || [];



  const fetchJson = async() =>{
         
      const BASE_URL= import.meta.env.VITE_API_URL;
        try{
          const geoResults = await fetch(
              `${BASE_URL}/county/name/${countyName}`,{
                  method: "POST",
                  headers:{
                      "Content-Type":  "text/plain"
                  },
                    
              }
          );

        if (!geoResults.ok) {
          throw new Error(`HTTP error! status: ${geoResults.status}`);
        }

        const geoResultsJson = await geoResults.json();

        setgeoData(geoResultsJson);
      
        
      } catch (error){
          console.error("Error fetching geo data:", error);
      }
    };

    return (
    <div>
      <input value={countyName}
        onChange={(e) => setCountyName(e.target.value)}
        placeholder="Get County"
        />
      <button onClick={fetchJson}>Fetch GeoJSON</button>
      <div> 
        <MapContainer  center={[-0.1300, 37.9082]} zoom={7.00}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {geoDataFeature.map(node =>(
          <Circle 
            key={node.id}
            radius={1500}
            center={[node.lat, node.lon]}
            pathOptions={{ color: 'green', fillColor: 'green', fillOpacity:0.5 }}
          >
            <Popup>
              {node.tags?.name ?? "Unnamed"}
            </Popup>
          </Circle>
        ))}   
      </MapContainer>
      </div>
  </div>
  );
 }

export default FetchGeojson;