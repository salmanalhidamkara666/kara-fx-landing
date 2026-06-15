import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import AdmZip from "adm-zip";
import { generateWXRContent } from "./scripts/generate-content";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Endpoint to download the WordPress Theme
  app.get("/api/download-theme", (req, res) => {
    try {
      const zip = new AdmZip();
      const themePath = path.join(process.cwd(), "theme/kara-fx-theme");
      
      if (!fs.existsSync(themePath)) {
        return res.status(404).json({ error: "Theme directory not found." });
      }

      zip.addLocalFolder(themePath);
      
      // Add screenshot if exists (trying to match generated filename)
      const screenshotPath = path.join(process.cwd(), "kara-fx-theme-screenshot.png");
      if (fs.existsSync(screenshotPath)) {
          zip.addLocalFile(screenshotPath, "", "screenshot.png");
      }
      
      // Add the content XML for easy import
      const contentXml = generateWXRContent();
      zip.addFile("content-import-kara-fx.xml", Buffer.from(contentXml, "utf8"));

      const buffer = zip.toBuffer();

      res.setHeader("Content-Type", "application/zip");
      res.setHeader("Content-Disposition", "attachment; filename=kara-fx-theme.zip");
      res.send(buffer);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate theme zip." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Download link available at http://localhost:${PORT}/api/download-theme`);
  });
}

startServer();
