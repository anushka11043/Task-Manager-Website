import express from "express";
import { adminOnly, protect } from "../middlewares/authMiddleware.js";
import { getUser, getUserById } from "../controllers/userController.js";

const router = express.Router();

// Keep your existing routes here.

router.get("/", protect, adminOnly, getUser);
router.get("/:id", protect,getUserById);
// router.delete("/:id", protect, adminOnly, deleteUser);



export default router;