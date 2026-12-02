import { Router } from "express";
import { getSupportContact } from "../controllers/support.controller";

const router = Router();

router.get("/", getSupportContact);

export default router;
