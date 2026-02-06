import express from 'express';
import * as controller from '../controllers/salutations.controller.js';

const router = express.Router();

router.get('/liste', controller.getToutesSalutations);
router.get('/liste_pour_langue/:code_langue', controller.getListeParLangue);

export default router;