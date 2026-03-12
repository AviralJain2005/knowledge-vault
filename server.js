import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import notesRouter from "./routes/notesRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss-clean";
dotenv.config();

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later.",
});

// connect database
connectDB();

// middleware
app.use(express.json()); // ⭐ must come before routes
app.use(express.static("public"));
app.use(express.json());

app.use(helmet());
app.use(mongoSanitize());
app.use(xss());

app.use("/api", limiter);
app.use("/api/auth", authRouter);
app.use("/api/notes", notesRouter);

app.use(errorMiddleware);

app.get("/", (req, res) => {
  res.send("Knowledge Vault API running");
});

const PORT = "5000";

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});

app.post("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You accessed a protected route",
    user: req.user,
  });
});
