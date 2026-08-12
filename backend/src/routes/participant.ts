import { Router } from 'express';
import { registerParticipant, getParticipant } from '../controllers/participant';

const router = Router();

router.post('/', registerParticipant);
router.get('/:id', getParticipant);

export default router;
