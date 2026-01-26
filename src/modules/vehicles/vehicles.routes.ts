import { Router } from "express";
import { vehicleController } from "./vehicles.controller";
import auth from "../../middleware/auth";

const router = Router();

// Public Routes
router.get("/", vehicleController.getAllVehicles);

router.get("/:id", vehicleController.getSingleVehicle);

// Admin Only
router.post("/", auth("admin"), vehicleController.createVehicle);

router.put("/:id", auth("admin"), vehicleController.updateVehicle);

router.delete("/:id", auth("admin"), vehicleController.deleteVehicle);

export const vehicleRoutes = router;
