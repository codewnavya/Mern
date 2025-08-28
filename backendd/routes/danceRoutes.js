import express from "express"
import { createDance, deleteDance, getDances, updateDance } from "../controllers/danceControllers.js";
const router = express.Router();

router.get("/", getDances);
router.post("/", createDance);
router.put("/:id", updateDance);
router.delete("/:id", deleteDance);

export default router;
