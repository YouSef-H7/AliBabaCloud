import type { Express } from "express";
import type { Server } from "http";
import path from "path";
import express from "express";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Add request logging
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
    });
    next();
  });

  // Serve static files from 'public' directory
  app.use(express.static(path.resolve(process.cwd(), 'public')));

  // API endpoints
  app.get('/api/info', (req, res) => {
    res.json({
      message: "Hello from Alibaba Cloud ECS!",
      platform: process.platform,
      nodeVersion: process.version,
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  });

  app.get('/health', (req, res) => {
    res.json({
      status: "ok",
      time: new Date().toISOString()
    });
  });

  // Serve the index.html for the root path explicitly if needed, 
  // though express.static usually handles it.
  app.get('/', (req, res) => {
    res.sendFile(path.resolve(process.cwd(), 'public', 'index.html'));
  });

  return httpServer;
}
