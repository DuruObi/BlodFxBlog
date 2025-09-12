import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertNewsletterSchema } from "@shared/schema";
import { ZodError } from "zod";
import bcrypt from "bcrypt";

// Constant dummy hash for timing attack prevention
// This hash has the same cost factor (12) as real user passwords
const DUMMY_HASH = "$2b$12$K2eiusKf0w1g0qKLb9jKAOGmk7mA8bQQqhWWjnKnJQqHqFgBbqGam";

// Simple in-memory rate limiting for auth endpoints
const authAttempts = new Map<string, { count: number; lastAttempt: number }>();
const MAX_AUTH_ATTEMPTS = 5;
const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes

// Rate limiting helper function
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const attempts = authAttempts.get(ip);
  
  if (!attempts) {
    authAttempts.set(ip, { count: 1, lastAttempt: now });
    return true;
  }
  
  // Reset if window expired
  if (now - attempts.lastAttempt > RATE_LIMIT_WINDOW) {
    authAttempts.set(ip, { count: 1, lastAttempt: now });
    return true;
  }
  
  attempts.count++;
  attempts.lastAttempt = now;
  
  return attempts.count <= MAX_AUTH_ATTEMPTS;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Blog posts endpoints
  app.get("/api/blog-posts", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPost(slug);
      
      if (!post) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  // Newsletter subscription endpoint
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const data = insertNewsletterSchema.parse(req.body);
      
      // Check if email is already subscribed
      const isSubscribed = await storage.isEmailSubscribed(data.email);
      if (isSubscribed) {
        return res.status(400).json({ message: "Email already subscribed" });
      }
      
      const subscription = await storage.subscribeToNewsletter(data);
      res.status(201).json({ message: "Successfully subscribed to newsletter" });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid email format",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to subscribe to newsletter" });
    }
  });

  // User registration endpoint
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      // Rate limiting check
      const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
      if (!checkRateLimit(clientIp)) {
        return res.status(429).json({ 
          message: "Too many registration attempts. Please try again later." 
        });
      }
      
      // Check if username or email already exists (prevent user enumeration with generic message)
      const existingUsername = await storage.getUserByUsername(data.username);
      const existingEmail = await storage.getUserByEmail(data.email);
      
      if (existingUsername || existingEmail) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      const user = await storage.createUser(data);
      
      // Remove password from response
      const { password, ...userResponse } = user;
      res.status(201).json({ 
        message: "User created successfully", 
        user: userResponse 
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: "Invalid user data",
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to create user" });
    }
  });

  // User login endpoint
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
      
      // Rate limiting check
      const clientIp = req.ip || req.connection.remoteAddress || 'unknown';
      if (!checkRateLimit(clientIp)) {
        return res.status(429).json({ 
          message: "Too many login attempts. Please try again later." 
        });
      }
      
      const user = await storage.getUserByEmail(email);
      
      // CRITICAL SECURITY FIX: Always perform bcrypt.compare to prevent timing attacks
      // This ensures consistent response times regardless of whether user exists
      const hashToCompare = user ? user.password : DUMMY_HASH;
      const isValidPassword = await bcrypt.compare(password, hashToCompare);
      
      // Only consider credentials valid if both user exists AND password matches
      const isValidCredentials = user && isValidPassword;
      
      if (!isValidCredentials) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Remove password from response
      const { password: _, ...userResponse } = user;
      res.json({ 
        message: "Login successful", 
        user: userResponse 
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to login" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
