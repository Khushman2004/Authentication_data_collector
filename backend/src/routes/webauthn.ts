import { Router } from 'express';
import { generateRegOptions, verifyRegResponse, generateAuthOptions, verifyAuthResponse } from '../controllers/webauthn';

const router = Router();

router.post('/register/options', generateRegOptions);
router.post('/register/verify', verifyRegResponse);
router.post('/authenticate/options', generateAuthOptions);
router.post('/authenticate/verify', verifyAuthResponse);

export default router;
