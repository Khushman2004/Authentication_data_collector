import { Router } from 'express';
import { submitQuestionnaire } from '../controllers/questionnaire';

const router = Router();

router.post('/', submitQuestionnaire);

export default router;
