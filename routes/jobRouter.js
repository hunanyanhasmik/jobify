import express from "express";


import {
    getAllJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob,
    showStats,
} from '../controllers/jobController.js';
import { validateIdParam, validateJobInput } from "../middleware/validationMiddleware.js";
import { checkForTestUser } from "../middleware/authMiddleware.js";


const router = express.Router();

router.get("/", getAllJobs);
router.post("/", checkForTestUser, validateJobInput, createJob);

router.get("/stats", showStats);

router.get("/:id", validateIdParam, getJob);
router.patch('/:id', checkForTestUser, validateJobInput, validateIdParam, updateJob);
router.delete("/:id", checkForTestUser, validateIdParam, deleteJob);


export default router;