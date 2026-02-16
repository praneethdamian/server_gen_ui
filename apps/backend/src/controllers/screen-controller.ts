import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import {
  ComponentSchema,
  ScreenLayoutSchema,
  UpdateScreenRequestSchema,
} from "@sdui/schema";
import { ZodError } from "zod";

const prisma = new PrismaClient();

export class ScreenController {
  /**
   * Get all screens
   */
  async getAllScreens(req: Request, res: Response) {
    try {
      const screens = await prisma.screen.findMany({
        orderBy: { updatedAt: "desc" },
      });

      const formattedScreens = screens.map((screen) => ({
        metadata: {
          screenId: screen.screenId,
          name: screen.name,
          description: screen.description,
          version: screen.version,
          published: screen.published,
          createdAt: screen.createdAt.toISOString(),
          updatedAt: screen.updatedAt.toISOString(),
        },
        components: JSON.parse(screen.components),
        globalStyles: screen.globalStyles ? JSON.parse(screen.globalStyles) : undefined,
      }));

      res.json({ success: true, data: formattedScreens });
    } catch (error) {
      console.error("Error fetching screens:", error);
      res.status(500).json({ success: false, error: "Failed to fetch screens" });
    }
  }

  /**
   * Get a specific screen by screenId
   */
  async getScreen(req: Request, res: Response) {
    try {
      const { screenId } = req.params;

      const screen = await prisma.screen.findUnique({
        where: { screenId },
      });

      if (!screen) {
        return res.status(404).json({
          success: false,
          error: "Screen not found",
        });
      }

      const layout = {
        metadata: {
          screenId: screen.screenId,
          name: screen.name,
          description: screen.description || undefined,
          version: screen.version,
          published: screen.published,
          createdAt: screen.createdAt.toISOString(),
          updatedAt: screen.updatedAt.toISOString(),
        },
        components: JSON.parse(screen.components),
        globalStyles: screen.globalStyles ? JSON.parse(screen.globalStyles) : undefined,
      };

      // Validate the layout against schema
      const validated = ScreenLayoutSchema.parse(layout);

      res.json({ success: true, data: validated });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: "Invalid screen data",
          details: error.errors,
        });
      }
      console.error("Error fetching screen:", error);
      res.status(500).json({ success: false, error: "Failed to fetch screen" });
    }
  }

  /**
   * Create a new screen
   */
  async createScreen(req: Request, res: Response) {
    try {
      const { screenId, name, description, components, globalStyles } = req.body;

      // Validate components
      const validatedComponents = components.map((comp: any) =>
        ComponentSchema.parse(comp)
      );

      const screen = await prisma.screen.create({
        data: {
          screenId,
          name,
          description,
          components: JSON.stringify(validatedComponents),
          globalStyles: globalStyles ? JSON.stringify(globalStyles) : null,
        },
      });

      res.status(201).json({
        success: true,
        data: {
          metadata: {
            screenId: screen.screenId,
            name: screen.name,
            description: screen.description,
            version: screen.version,
            published: screen.published,
            createdAt: screen.createdAt.toISOString(),
            updatedAt: screen.updatedAt.toISOString(),
          },
          components: JSON.parse(screen.components),
          globalStyles: screen.globalStyles ? JSON.parse(screen.globalStyles) : null,
        },
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: "Invalid component schema",
          details: error.errors,
        });
      }
      console.error("Error creating screen:", error);
      res.status(500).json({ success: false, error: "Failed to create screen" });
    }
  }

  /**
   * Update an existing screen (or create if it doesn't exist - upsert)
   */
  async updateScreen(req: Request, res: Response) {
    try {
      const { screenId } = req.params;
      const updateData = UpdateScreenRequestSchema.parse({
        screenId,
        ...req.body,
      });

      // Validate components if provided
      if (updateData.components) {
        updateData.components.forEach((comp) => ComponentSchema.parse(comp));
      }

      const existingScreen = await prisma.screen.findUnique({
        where: { screenId },
      });

      // Upsert: Create if doesn't exist, update if it does
      const screen = existingScreen
        ? await prisma.screen.update({
            where: { screenId },
            data: {
              name: updateData.metadata?.name || existingScreen.name,
              description: updateData.metadata?.description || existingScreen.description,
              components: updateData.components ? JSON.stringify(updateData.components) : existingScreen.components,
              globalStyles: updateData.globalStyles ? JSON.stringify(updateData.globalStyles) : existingScreen.globalStyles,
              version: { increment: 1 },
            },
          })
        : await prisma.screen.create({
            data: {
              screenId,
              name: updateData.metadata?.name || "Untitled Screen",
              description: updateData.metadata?.description,
              components: JSON.stringify(updateData.components || []),
              globalStyles: updateData.globalStyles ? JSON.stringify(updateData.globalStyles) : null,
            },
          });

      res.json({
        success: true,
        data: {
          metadata: {
            screenId: screen.screenId,
            name: screen.name,
            description: screen.description,
            version: screen.version,
            published: screen.published,
            createdAt: screen.createdAt.toISOString(),
            updatedAt: screen.updatedAt.toISOString(),
          },
          components: JSON.parse(screen.components),
          globalStyles: screen.globalStyles ? JSON.parse(screen.globalStyles) : null,
        },
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          error: "Invalid update data",
          details: error.errors,
        });
      }
      console.error("Error updating screen:", error);
      res.status(500).json({ success: false, error: "Failed to update screen" });
    }
  }

  /**
   * Delete a screen
   */
  async deleteScreen(req: Request, res: Response) {
    try {
      const { screenId } = req.params;

      await prisma.screen.delete({
        where: { screenId },
      });

      res.json({ success: true, message: "Screen deleted successfully" });
    } catch (error) {
      console.error("Error deleting screen:", error);
      res.status(500).json({ success: false, error: "Failed to delete screen" });
    }
  }

  /**
   * Publish or unpublish a screen
   */
  async publishScreen(req: Request, res: Response) {
    try {
      const { screenId } = req.params;
      const { published } = req.body;

      const screen = await prisma.screen.update({
        where: { screenId },
        data: { published: published === true },
      });

      res.json({
        success: true,
        data: {
          screenId: screen.screenId,
          published: screen.published,
        },
      });
    } catch (error) {
      console.error("Error publishing screen:", error);
      res.status(500).json({ success: false, error: "Failed to publish screen" });
    }
  }
}
