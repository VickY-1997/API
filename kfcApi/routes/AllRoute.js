import express from 'express'
import { login, logout, signup } from '../controller/authController.js'
import { getAllKfcStore, kfcStore } from '../controller/kfcStoreController.js'
const router = express.Router()

// auth routes

router.get('/signup', signup)
router.get('/login', login)
router.get('/logout', logout)

//kfcStore routes

router.post('/kfcStore', kfcStore)
router.get('/kfcStore', getAllKfcStore)

export default router