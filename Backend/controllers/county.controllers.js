import { getCountyById, getCountiesNameCoordinates } from '../services/map.service.js';

    
export async function getCountyByIdController(req, res){
        try {
            const id = BigInt(req.params.osm_id)
            const county =await getCountyById(id)
            res.json({
                data: county,
                success:true
            }).status(200);
        } catch (err) {
            return res.status(500).json({ error: err.message });
  }
 }   
 
export async function getCountiesNameCoordinatesController (req,res){
        try{
            
            const county = await getCountiesNameCoordinates(req.params.name_of)
            res.json({
                success:true,
                data:county,
            }).status(200);
        }catch(err){
            return res.status(500).json({ error: err.message });
     }
}
