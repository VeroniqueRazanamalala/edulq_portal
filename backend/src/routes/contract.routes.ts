import { Router } from "express";
import { ContractController } from "../controllers/contract.controller.js";
import { validate } from "../middlewares/validate.js";
import { createContractSchema } from "../validators/contract.validator.js";

const router = Router();

router.get("/", ContractController.findAll);
router.post("/", validate(createContractSchema), ContractController.create);
router.get("/:id", ContractController.findById);
router.get("/:id/pdf", ContractController.generatePdf);
router.post("/:id/validate", ContractController.validate);

export default router;
