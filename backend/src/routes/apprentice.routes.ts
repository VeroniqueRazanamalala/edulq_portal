import { Router } from "express";
import { ApprenticeController } from "../controllers/apprentice.controller.js";
import { validate } from "../middlewares/validate.js";
import { createApprenticeSchema } from "../validators/apprentice.validator.js";

const router = Router();

router.post(
  "/",
  validate(createApprenticeSchema),
  ApprenticeController.create
);

router.get("/", ApprenticeController.findAll);

export default router;
