

import express from 'express'
import { regiseter,login, getAllUsers,updateUser,deleteUser,findUserById } from '../controllers/studentController.js';
import { verifyToken } from '../middleware/auth.js';
const router=express.Router();

router.post('/register',regiseter)
router.post('/login',login)

router.get('/getAllUser',getAllUsers)
router.put('/updateUser/:id',updateUser)

router.delete('/deleteUser/:id',verifyToken,deleteUser)
router.get('/get/:id',findUserById)

export default router;