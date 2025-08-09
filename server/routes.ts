import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, loginUserSchema, insertOrderSchema } from "@shared/schema";
import { discordBot } from "./discord-bot";
import session from "express-session";
import MemoryStore from "memorystore";

const MemoryStoreSession = MemoryStore(session);

export async function registerRoutes(app: Express): Promise<Server> {
  // Session configuration
  app.use(session({
    store: new MemoryStoreSession({
      checkPeriod: 86400000 // prune expired entries every 24h
    }),
    secret: process.env.SESSION_SECRET || 'cxn-store-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  // Auth routes
  app.post('/api/auth/register', async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmailOrUsername(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email đã được sử dụng" });
      }

      const existingUsername = await storage.getUserByEmailOrUsername(userData.username);
      if (existingUsername) {
        return res.status(400).json({ message: "Username đã được sử dụng" });
      }

      const user = await storage.createUser(userData);
      const { password, ...userWithoutPassword } = user;
      
      req.session.userId = user.id;
      res.json({ user: userWithoutPassword });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const credentials = loginUserSchema.parse(req.body);
      const user = await storage.validateUser(credentials);
      
      if (!user) {
        return res.status(401).json({ message: "Thông tin đăng nhập không chính xác" });
      }

      const { password, ...userWithoutPassword } = user;
      req.session.userId = user.id;
      res.json({ user: userWithoutPassword });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Không thể đăng xuất" });
      }
      res.json({ message: "Đăng xuất thành công" });
    });
  });

  app.get('/api/auth/me', async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Chưa đăng nhập" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  // Product routes
  app.get('/api/products', async (req, res) => {
    try {
      const { category } = req.query;
      const products = category 
        ? await storage.getProductsByCategory(category as string)
        : await storage.getProducts();
      res.json(products);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
      }
      res.json(product);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Order routes
  app.post('/api/orders', async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Cần đăng nhập để đặt hàng" });
      }

      const orderData = insertOrderSchema.parse({
        ...req.body,
        userId: req.session.userId
      });

      // Get user info for Discord notification
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(401).json({ message: "User không tồn tại" });
      }

      const order = await storage.createOrder(orderData);
      
      // Send Discord notification
      try {
        await discordBot.sendOrderNotification({
          orderId: order.id,
          customerEmail: user.email,
          discordId: user.discordId,
          items: order.items as Array<{ name: string; option: string; price: number; quantity: number }>,
          totalAmount: order.totalAmount
        });
      } catch (error) {
        console.error('Failed to send Discord notification:', error);
        // Don't fail the order creation if Discord notification fails
      }
      
      res.json(order);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get('/api/orders', async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Cần đăng nhập để xem đơn hàng" });
      }

      const orders = await storage.getUserOrders(req.session.userId);
      res.json(orders);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get('/api/orders/:id', async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Cần đăng nhập" });
      }

      const order = await storage.getOrder(req.params.id);
      if (!order || order.userId !== req.session.userId) {
        return res.status(404).json({ message: "Không tìm thấy đơn hàng" });
      }

      res.json(order);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Balance routes
  app.post('/api/user/balance', async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Cần đăng nhập" });
      }

      const { amount } = req.body;
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Số tiền không hợp lệ" });
      }

      await storage.updateUserBalance(req.session.userId, amount);
      const user = await storage.getUser(req.session.userId);
      
      res.json({ balance: user?.balance || 0 });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
