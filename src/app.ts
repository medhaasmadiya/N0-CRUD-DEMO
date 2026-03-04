import express, { NextFunction, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import userRouter from "./routes/user.routes";
import { swaggerSpec } from "./swagger";

const app = express();

app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/users", userRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  res.status(500).json({ message: "Internal server error", error: err.message });
});

export default app;
