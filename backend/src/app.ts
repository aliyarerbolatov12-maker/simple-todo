import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import hpp from "hpp";

import { errorMiddleware } from "@common/middleware/errorMiddleWare";
import taskRouter from "@modules/tasks/task.routes";

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(helmet());
app.use(hpp());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later.",
});
app.use("/api", limiter);

app.use("/api/tasks", taskRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorMiddleware);

app.use(morgan("combined"));

export default app;
