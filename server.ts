import express from "express";
import path from "path";
import fs from "fs/promises";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const SETTINGS_FILE = path.join(process.cwd(), "settings.json");
const ORDERS_FILE = path.join(process.cwd(), "orders.json");
const MENU_FILE = path.join(process.cwd(), "menu.json");

async function getSettings() {
  try {
    const data = await fs.readFile(SETTINGS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return {
      whatsappNumber: "2347039985714",
      systemInstruction: "You are a helpful customer support assistant for Tastia Restaurant, Bakery and Cafe located at 1 Brackenbury St, LGA, Abakaliki 480251, Ebonyi. You offer special jollof rice, grilled fish, pastries, and more. Prices are in Nigerian Naira (₦).",
      socials: { instagram: "#", facebook: "#", tiktok: "#" },
      contact: { address: "1 Brackenbury St, LGA, Abakaliki 480251, Ebonyi", phone: "0703 998 5714", email: "hello@tastia.com", hours: "Mon - Sun: 8:00 AM - 10:00 PM" },
      hero: { bestsellerName: "Special Jollof with Succulent Beef", bestsellerImage: "/assets/aistudio/IMG_b3f3f562-8b48-490b-ab31-6d0dd0ea2d4e_aa64b6b3.jpg", bestsellerIcon: "🥘" }
    };
  }
}

async function getOrders() {
  try {
    const data = await fs.readFile(ORDERS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function getMenu() {
  try {
    const data = await fs.readFile(MENU_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const verifyAdmin = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const settings = await getSettings();
    if (!settings.pin) return next();
    
    const providedPin = req.headers['x-admin-pin'];
    if (settings.pin !== providedPin) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  };

  app.post("/api/verify-pin", async (req, res) => {
    const { pin } = req.body;
    const settings = await getSettings();
    
    if (!settings.pin) {
      res.json({ success: true, isSetup: true });
    } else if (settings.pin === pin) {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid PIN", hint: settings.hint });
    }
  });

  app.get("/api/settings", async (req, res) => {
    const settings = await getSettings();
    const { pin, ...safeSettings } = settings;
    res.json({ ...safeSettings, hasPin: !!pin });
  });

  app.post("/api/settings", verifyAdmin, async (req, res) => {
    try {
      const newSettings = req.body;
      const currentSettings = await getSettings();
      // Keep existing pin if not provided in newSettings
      if (!newSettings.pin && currentSettings.pin) {
        newSettings.pin = currentSettings.pin;
      }
      await fs.writeFile(SETTINGS_FILE, JSON.stringify(newSettings, null, 2));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to save settings" });
    }
  });

  app.get("/api/orders", verifyAdmin, async (req, res) => {
    const orders = await getOrders();
    res.json(orders);
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const order = req.body;
      const newOrder = {
        id: Date.now().toString(),
        ...order,
        status: "pending",
        createdAt: new Date().toISOString()
      };
      
      const orders = await getOrders();
      orders.unshift(newOrder); // Add to beginning
      await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
      
      res.json(newOrder);
    } catch (error) {
      res.status(500).json({ error: "Failed to place order" });
    }
  });

  app.patch("/api/orders/:id", verifyAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const orders = await getOrders();
      const index = orders.findIndex((o: any) => o.id === id);
      
      if (index === -1) return res.status(404).json({ error: "Order not found" });
      
      orders[index].status = status;
      await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
      
      res.json(orders[index]);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order" });
    }
  });

  app.delete("/api/orders/:id", verifyAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const orders = await getOrders();
      const updatedOrders = orders.filter((o: any) => o.id !== id);
      
      if (orders.length === updatedOrders.length) {
        return res.status(404).json({ error: "Order not found" });
      }

      await fs.writeFile(ORDERS_FILE, JSON.stringify(updatedOrders, null, 2));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete order" });
    }
  });

  app.get("/api/menu", async (req, res) => {
    const menu = await getMenu();
    res.json(menu);
  });

  app.post("/api/menu", verifyAdmin, async (req, res) => {
    try {
      const item = req.body;
      const newItem = { id: Date.now().toString(), ...item };
      const menu = await getMenu();
      menu.push(newItem);
      await fs.writeFile(MENU_FILE, JSON.stringify(menu, null, 2));
      res.json(newItem);
    } catch (error) {
      res.status(500).json({ error: "Failed to add menu item" });
    }
  });

  app.put("/api/menu/:id", verifyAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const updatedItem = req.body;
      const menu = await getMenu();
      const index = menu.findIndex((m: any) => m.id === id);
      
      if (index === -1) return res.status(404).json({ error: "Menu item not found" });
      
      menu[index] = { ...menu[index], ...updatedItem, id }; // ensure ID doesn't change
      await fs.writeFile(MENU_FILE, JSON.stringify(menu, null, 2));
      res.json(menu[index]);
    } catch (error) {
      res.status(500).json({ error: "Failed to update menu item" });
    }
  });

  app.delete("/api/menu/:id", verifyAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const menu = await getMenu();
      const updatedMenu = menu.filter((m: any) => m.id !== id);
      
      if (menu.length === updatedMenu.length) {
        return res.status(404).json({ error: "Menu item not found" });
      }

      await fs.writeFile(MENU_FILE, JSON.stringify(updatedMenu, null, 2));
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete menu item" });
    }
  });

  // API route for chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured" });
      }

      const settings = await getSettings();
      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: [
          ...history,
          { role: "user", parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: settings.systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Chatbot Error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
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
  });
}

startServer();
