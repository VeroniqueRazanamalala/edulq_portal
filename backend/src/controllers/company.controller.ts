import type { Request, Response } from "express";
import { CompanyService } from "../services/company.service.js";

export class CompanyController {
  static async create(req: Request, res: Response) {
    const company = await CompanyService.create(
      req.body,
      req.user!.tenantId
    );
    res.status(201).json({ status: "success", data: company });
  }

  static async findAll(req: Request, res: Response) {
    const companies = await CompanyService.findAllByTenant(req.user!.tenantId);
    res.json({ status: "success", data: companies });
  }
}
