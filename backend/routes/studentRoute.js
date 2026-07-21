

import express from 'express'
import { regiseter } from '../controllers/studentController.js';

const router=express.Router();

router.get('/',regiseter)

export default router;