import type { Request, Response } from "express";
import { AuthService } from "../services/auth.service.js";

export class AuthController {
  static async login(req: Request, res: Response) {
    const result = await AuthService.login(req.body);
    res.json({ status: "success", data: result });
  }

  static async register(req: Request, res: Response) {
    const result = await AuthService.register(req.body);
    res.status(201).json({ status: "success", data: result });
  }
}
