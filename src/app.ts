import express, { Request, Response } from "express";
import initDB, { pool } from "./config/db";
import { userRoutes } from "./modules/users/users.routes";
import { authRoutes } from "./modules/auth/auth.routes";
import { userControllers } from "./modules/users/users.controller";
import { vehicleRoutes } from "./modules/vehicles/vehicles.routes";
import { bookingRoutes } from "./modules/bookings/bookings.routes";

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

initDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Vehicle rental system");
});

// users CRUD
app.use("/api/v1/users", userRoutes);

// Vehicle CRUD
app.use("/api/v1/vehicles", vehicleRoutes);

// Booking CRUD
app.use("/api/v1/bookings", bookingRoutes);

// auth CRUD
app.post("/api/v1/auth/signup", userControllers.createUser);

app.use("/api/v1/auth/signin", authRoutes);

// file not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "File Not Found",
    path: req.path,
  });
});

export default app;
