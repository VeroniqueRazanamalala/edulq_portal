import type { Request, Response } from "express";
import { ContractService } from "../services/contract.service.js";
import { generateContractPdf } from "../utils/pdf.js";

export class ContractController {
  static async create(req: Request, res: Response) {
    const contract = await ContractService.create(
      req.body,
      req.user!.tenantId
    );
    res.status(201).json({ status: "success", data: contract });
  }
  static async findAll(req: Request, res: Response) {
    const contracts = await ContractService.findAllByTenant(req.user!.tenantId);
    res.json({ status: "success", data: contracts });
  }

  static async findById(req: Request, res: Response) {
    const contract = await ContractService.findById(
      req.params.id,
      req.user!.tenantId
    );
    res.json({ status: "success", data: contract });
  }

  static async generatePdf(req: Request, res: Response) {
    const contract = await ContractService.findById(
      req.params.id,
      req.user!.tenantId
    );

    generateContractPdf(
      {
        contract,
        apprentice: contract.apprentice,
        company: contract.company,
        tenant: contract.tenant,
      },
      res
    );
  }

  static async validate(req: Request, res: Response) {
    const contract = await ContractService.validate(
      req.params.id,
      req.user!.tenantId
    );
    res.json({ status: "success", data: contract });
  }
}
