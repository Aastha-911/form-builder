import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AdminRequest extends Request {
  admin?: any;
}

export const adminAuth = (req: AdminRequest, res: Response, next: NextFunction) => {
  const token = req.headers["x-admin-token"] as string;

  if (!token) {
    return res.status(401).json({ message: "Admin token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.ADMIN_SECRET as string);
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid admin token" });
  }
};
