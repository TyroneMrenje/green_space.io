import pool from '../config/database.js';
import osmtogeojson from "osmtogeojson"


export async function getCountyById(osm_id){
        try{ 
                const result = await pool.query('SELECT * FROM counties WHERE osm_id = $1', [osm_id]);
                if (result.rows.length === 0) {
                console.log(`County with osm_id ${osm_id} not found.`);
                    return null;
            } 
                return result.rows[0];
        }
        catch (error) {
                console.error(`Error fetching county with osm_id ${osm_id}:`, error.message);
        }
        return null;
}

export async function getCountiesNameCoordinates(name_of){
       try{
           const data = await pool.query(`SELECT south,west,north,east
       FROM counties
       WHERE name_of % $1
       ORDER BY name_of <-> $1
       LIMIT 1`, [name_of]);
           if(data.rows.length ===0){
                console.log(`No counties found with the name ${name_of}`);
                return null;
           }
        
        const {south, west, north, east} = data.rows[0];
        const query = `
        [out:json][timeout:90];
        (
        node["leisure"~"park|garden|dog_park|swimming_pool|fishing|dance"](${south},${west},${north},${east});
        
        node["tourism"~"museum|gallery|artwork|camp_site|zoo|picnic_site"](${south},${west},${north},${east});
       
        node["amenity"~"animal_shelter|bar"](${south},${west},${north},${east});
       
        node["waterway"="waterfall"](${south},${west},${north},${east});
      
        );
        out center;
        `;

        var result = await fetch(
        "https://overpass-api.de/api/interpreter",
        {
        method: "POST",
        body: "data=" + encodeURIComponent(query),
        }
        );

        const osmData = await result.json();
        return osmData;
        
    } catch (error) {
                console.error(`Error fetching counties with the name ${name_of}:`, error.message);
        }
       
}

export async function getMapRoutes(){
        try{
           const data = await pool.query(`SELECT south,west, north, east 
                FROM counties  WHERE name_of % $1
                ORDER BY name_of <-> $1
                LIMIT 1 `,[name_of])
                
                if(data.rows.length ===0){
                console.log(`No counties found with the name ${name_of}`);
                return null;
               }
         }catch(error){
                console.error(`Error fetching data:`, error.message);
        }
        const {south, west, north, east} = data.rows[0];

        
}
