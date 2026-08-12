import { Router } from 'express';
import { startExperiment, completeExperiment } from '../controllers/experiment';

const router = Router();

router.post('/start', startExperiment);
router.post('/:id/complete', completeExperiment);

export default router;
