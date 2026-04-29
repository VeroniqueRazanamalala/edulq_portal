import type { Request, Response } from "express";
import { ApprenticeService } from "../services/apprentice.service.js";

export class ApprenticeController {
  static async create(req: Request, res: Response) {
    const apprentice = await ApprenticeService.create(
      req.body,
      req.user!.tenantId
    );
    res.status(201).json({ status: "success", data: apprentice });
  }

  static async findAll(req: Request, res: Response) {
    const apprentices = await ApprenticeService.findAllByTenant(
      req.user!.tenantId
    );
    res.json({ status: "success", data: apprentices });
  }
}
