import { Router } from 'express';
import { getCountyByIdController, getCountiesNameCoordinatesController } from '../controllers/county.controllers.js';

const router  = Router();
router.get('/county/:osm_id', getCountyByIdController)
router.get('/county/name/:name_of', getCountiesNameCoordinatesController)

export default router;