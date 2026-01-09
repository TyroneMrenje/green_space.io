import "../styles.css"
import "leaflet/dist/leaflet.css";
import  { MapContainer, Marker, TileLayer,Popup} from "react-leaflet";
import { Icon } from "leaflet";
import Navbar from "../Components/Navbar";
import { useState } from "react";
import { VscSearch } from "react-icons/vsc";
import { RiDirectionFill } from "react-icons/ri";
import { MdCancel } from "react-icons/md";
import { CiGps } from "react-icons/ci";
import LocationMarker from "./map_locate";
import FetchGeojson from "./geojson_map";

export default function MapLeaflet (){
   
  type myMarkers = {
  position: [number, number];
  popUp: string;
  };
  const markers: myMarkers[] =[
    {
      position: [-4.0386, 39.6485],
      popUp: "Mombasani"
    },
    {
      position: [-0.4597,36.1007],
      popUp: "Naks"
    },
    {
      position: [2.7655, 35.5977],
      popUp: "Turkana"
    },
  ]

  const customIcon = new Icon ({
    iconUrl: "https://cdn-icons-png.flaticon.com/128/684/684908.png",
    iconSize: [25, 25]
  })

  const[ismapOpen, setmapOpen] = useState(false)

  function toggleMap(){
    setmapOpen(!ismapOpen)
  }
  
   return(
    <div className="box-border scroll-smooth overflow-x-hidden bg-[#003631] text-[#ffeda8] h-full w-full">
      <Navbar />
      <div className="flex justify-around mt-20 p-15 ">
       {!ismapOpen && <form className=" flex flex-row  relative w-90 h-50 mt-10" >
            <input
              type="text"
              placeholder="Search by county"
              className=" bg-white text-black border-none rounded-md w-75 h-10 px-4"
              required
            />
            <div className="text-">
              <button type="submit" className=" text-[20px] absolute right-18 top-2">
              <VscSearch className="font-semibold text-gray-500" />
            </button>
            </div>
            <div>
               <button type="button" onClick={toggleMap} className="ml-5">
                    <RiDirectionFill className="text-[#f8f8ff] text-[35px]"/> 
                </button>
            </div>
        </form> }
        
        { ismapOpen && (
          <div className="flex relative w-90 h-50 mt-10">
            <div className="space-y-5">
              <div className="flex flex-row">
               <input type="text" placeholder="Enter location" className="bg-white text-black border-none rounded-md w-75 h-10 px-4" />
               <button type="button" onClick={toggleMap} className="ml-5">
                 <MdCancel  size={30}className="text-[#f8f8ff] "/> 
                </button>
              </div>
              <div className="flex flex-row">
                <input type="text" placeholder="Enter location" className="bg-white text-black border-none rounded-md w-75 h-10 px-4" />
                 <button type="button" onClick={LocationMarker} className="ml-5">
                 <CiGps size={30} className="text-[#f8f8ff]" />
               </button>
              </div>
            </div>        
          </div>
        )
        } 
        <div> 
          <MapContainer  center={[-0.1300, 37.9082]} zoom={7.00}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {markers.map(marker =>(
              <Marker position={marker.position} icon={customIcon}>
                <Popup>{marker.popUp}</Popup>
              </Marker>
            ))}
            <LocationMarker />
            <FetchGeojson />
          </MapContainer>
        </div>
       
      </div>
      <footer className="border-t border-border h-20">
        <div className="flex items-center justify-center">
          <p>Developed by Tyrone Mrenje&copy;</p>
        </div>
       </footer>
    </div>
   )
}