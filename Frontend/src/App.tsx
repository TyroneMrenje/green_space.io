import MapLeaflet from './map/map_leaflet'
import FetchGeojson from './map/geojson_map';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'

function App() {
  
  return (
    <Router>
      <Routes>
         <Route path="/" element={<MapLeaflet />}  />
         <Route path="/geojson" element={<FetchGeojson />}  />
      </Routes>
    </Router>    
  )
}

export default App
