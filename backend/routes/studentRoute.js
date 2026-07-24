

import express from 'express'
import { regiseter,login, getAllUsers,updateUser,deleteUser,findUserById } from '../controllers/studentController.js';
import { verifyToken } from '../middleware/auth.js';
import { isAdmin } from '../middleware/isAdmin.js';
const router=express.Router();

router.post('/register',regiseter)
router.post('/login',login)

router.get('/getAllUser',verifyToken,getAllUsers)
router.put('/updateUser/:id',verifyToken,updateUser)

router.delete('/deleteUser/:id',verifyToken,isAdmin,deleteUser)
router.get('/get/:id',verifyToken,findUserById)

export default router;