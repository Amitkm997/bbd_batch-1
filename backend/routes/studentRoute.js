

import express from 'express'
import { regiseter,login } from '../controllers/studentController.js';

const router=express.Router();

router.post('/register',regiseter)
router.post('/login',login)

export default router;