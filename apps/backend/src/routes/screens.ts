import { Router } from "express";
import { ScreenController } from "../controllers/screen-controller";

const router = Router();
const controller = new ScreenController();

// Get all screens
router.get("/", controller.getAllScreens);

// Get a specific screen by screenId
router.get("/:screenId", controller.getScreen);

// Create a new screen
router.post("/", controller.createScreen);

// Update an existing screen
router.put("/:screenId", controller.updateScreen);

// Delete a screen
router.delete("/:screenId", controller.deleteScreen);

// Publish/unpublish a screen
router.patch("/:screenId/publish", controller.publishScreen);

export { router as screenRoutes };
