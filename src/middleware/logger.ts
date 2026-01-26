import { NextFunction, Request, Response } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  const { method, path, ip } = req;
  res.on("finish", () => {
    const duration = Date.now() - start;
    const statusCode = res.statusCode;
    const userAgent = req.get("user-agent") || "Unknown Device";

    // console.log(
    //   `[${new Date().toISOString()}] ${method} ${path} | Status: ${statusCode} | Time: ${duration}ms | IP: ${ip} | Device: ${userAgent}`,
    // );
  });

  next();
};

export default logger;
