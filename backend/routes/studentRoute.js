

import express from 'express'
import { regiseter } from '../controllers/studentController.js';

const router=express.Router();

router.post('/register',regiseter)

export default router;