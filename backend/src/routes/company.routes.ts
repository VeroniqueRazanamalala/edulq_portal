import { Router } from "express";
import { CompanyController } from "../controllers/company.controller.js";
import { validate } from "../middlewares/validate.js";
import { createCompanySchema } from "../validators/company.validator.js";

const router = Router();

router.get("/", CompanyController.findAll);
router.post("/", validate(createCompanySchema), CompanyController.create);

export default router;
