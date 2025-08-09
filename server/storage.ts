import { type User, type InsertUser, type Product, type Order, type InsertOrder, type LoginUser } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmailOrUsername(identifier: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(userId: string, amount: number): Promise<void>;
  validateUser(credentials: LoginUser): Promise<User | null>;
  getUsers(): Promise<User[]>;
  updateUser(userId: string, updates: Partial<User>): Promise<User>;
  
  // Product methods
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  
  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getUserOrders(userId: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private products: Map<string, Product> = new Map();
  private orders: Map<string, Order> = new Map();

  constructor() {
    this.seedData();
  }

  private async seedData() {
    // Seed products
    const productData = [
      {
        id: "fivem-cheat",
        name: "Cheat CxN Fivem",
        description: "Advanced FiveM mod menu với features độc quyền",
        category: "fivem",
        features: [
          "Advanced Aimbot với smooth aim",
          "ESP/Wallhack cho tất cả objects",
          "Triggerbot tự động",
          "Vehicle spawner + modifications",
          "Money/RP booster",
          "Teleport system",
          "God mode & unlimited ammo",
          "Anti-ban protection"
        ],
        pricing: [
          { label: "1 Tuần", price: 250000, recommended: false },
          { label: "Lifetime", price: 550000, recommended: true }
        ],
        isActive: true,
        createdAt: new Date()
      },
      {
        id: "launcher-cheat",
        name: "Cheat CxN Launcher",
        description: "Multi-game cheat launcher với AI detection bypass",
        category: "launcher",
        features: [
          "Multi-game support (15+ games)",
          "Auto-update system",
          "AI-powered anti-detection",
          "Cloud config sync",
          "Real-time status monitoring",
          "Custom script loader",
          "Hardware ID protection",
          "Professional UI/UX"
        ],
        pricing: [
          { label: "1 Tháng", price: 600000, recommended: true }
        ],
        isActive: true,
        createdAt: new Date()
      },
      {
        id: "rockstar-account",
        name: "Account Rockstar",
        description: "Premium Rockstar accounts với full access",
        category: "accounts",
        features: [
          "Full access Rockstar account",
          "GTA V + Online access",
          "Red Dead Redemption 2",
          "Max Payne series",
          "Clean account history",
          "30 days warranty",
          "Email access included",
          "Instant delivery"
        ],
        pricing: [
          { label: "Mỗi Account", price: 15000, recommended: true }
        ],
        isActive: true,
        createdAt: new Date()
      },
      {
        id: "discord-bot",
        name: "Custom Discord Bot",
        description: "Bot Discord tùy chỉnh theo yêu cầu",
        category: "services",
        features: [
          "Custom commands & features",
          "Music bot capabilities",
          "Moderation tools",
          "Economy system",
          "Ticket system",
          "Role management",
          "Custom dashboard",
          "Hosting & maintenance"
        ],
        pricing: [
          { label: "Basic Bot", price: 100000, recommended: false },
          { label: "Advanced Bot", price: 150000, recommended: true }
        ],
        isActive: true,
        createdAt: new Date()
      }
    ];

    for (const product of productData) {
      this.products.set(product.id, product as Product);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmailOrUsername(identifier: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === identifier || user.username === identifier
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    
    const user: User = {
      ...insertUser,
      id,
      password: hashedPassword,
      balance: 0,
      isAdmin: false,
      createdAt: new Date(),
    };
    
    this.users.set(id, user);
    return user;
  }

  async updateUserBalance(userId: string, amount: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      user.balance = (user.balance || 0) + amount;
      this.users.set(userId, user);
    }
  }

  async validateUser(credentials: LoginUser): Promise<User | null> {
    const user = await this.getUserByEmailOrUsername(credentials.identifier);
    if (!user) return null;

    const isValid = await bcrypt.compare(credentials.password, user.password);
    return isValid ? user : null;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isActive);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(
      p => p.category === category && p.isActive
    );
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      ...insertOrder,
      id,
      status: "pending",
      createdAt: new Date(),
    };
    
    this.orders.set(id, order);
    return order;
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(o => o.userId === userId);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error('User not found');
    }
    
    const updatedUser = { ...user, ...updates };
    this.users.set(userId, updatedUser);
    return updatedUser;
  }
}

export const storage = new MemStorage();
