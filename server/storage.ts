import { type User, type InsertUser, type BlogPost, type InsertBlogPost, type Newsletter, type InsertNewsletter } from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Blog post methods
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;

  // Newsletter methods
  subscribeToNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  isEmailSubscribed(email: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private blogPosts: Map<string, BlogPost>;
  private newsletters: Map<string, Newsletter>;

  constructor() {
    this.users = new Map();
    this.blogPosts = new Map();
    this.newsletters = new Map();
    this.seedBlogPosts();
  }

  private seedBlogPosts() {
    const posts: BlogPost[] = [
      {
        id: "1",
        title: "Affiliate Marketing in 2025: Strategies, Tools, and Trust-Building for Long-Term Success",
        slug: "affiliate-marketing-2025-strategies-tools-trust",
        excerpt: "The complete guide to mastering affiliate marketing in the AI era. Learn advanced strategies, discover game-changing tools, and build unshakeable trust with your audience.",
        content: "Complete content here...",
        author: "Marcus Chen",
        category: "Pillar",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        readTime: 12,
        isPillar: true,
        publishedAt: new Date("2024-12-15"),
        createdAt: new Date("2024-12-15"),
      },
      {
        id: "2",
        title: "Affiliate Marketing Trends to Watch in 2025",
        slug: "affiliate-marketing-trends-2025",
        excerpt: "Discover the emerging trends that will shape affiliate marketing in 2025, from AI-driven personalization to new social commerce platforms.",
        content: "Complete content here...",
        author: "Sarah Johnson",
        category: "Trends",
        imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 8,
        isPillar: false,
        publishedAt: new Date("2024-12-12"),
        createdAt: new Date("2024-12-12"),
      },
      {
        id: "3",
        title: "Best AI Tools for Affiliate Marketers",
        slug: "best-ai-tools-affiliate-marketers",
        excerpt: "Explore the most powerful AI tools that can automate your workflow, optimize content, and maximize your affiliate marketing ROI.",
        content: "Complete content here...",
        author: "Alex Rodriguez",
        category: "AI Tools",
        imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 6,
        isPillar: false,
        publishedAt: new Date("2024-12-10"),
        createdAt: new Date("2024-12-10"),
      },
      {
        id: "4",
        title: "TikTok & Reels for Affiliate Growth",
        slug: "tiktok-reels-affiliate-growth",
        excerpt: "Master short-form video content to drive massive affiliate sales through TikTok and Instagram Reels with proven strategies.",
        content: "Complete content here...",
        author: "Emma Davis",
        category: "Social Media",
        imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 10,
        isPillar: false,
        publishedAt: new Date("2024-12-08"),
        createdAt: new Date("2024-12-08"),
      },
      {
        id: "5",
        title: "Building Trust in a Distrustful Market",
        slug: "building-trust-distrustful-market",
        excerpt: "Learn how to establish credibility and build lasting relationships with your audience in an increasingly skeptical digital landscape.",
        content: "Complete content here...",
        author: "Michael Chen",
        category: "Trust Building",
        imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 9,
        isPillar: false,
        publishedAt: new Date("2024-12-06"),
        createdAt: new Date("2024-12-06"),
      },
      {
        id: "6",
        title: "SaaS Affiliate Programs & Future Predictions",
        slug: "saas-affiliate-programs-predictions",
        excerpt: "Explore the most lucrative SaaS affiliate opportunities and predictions for the software industry's growth trajectory.",
        content: "Complete content here...",
        author: "Lisa Wang",
        category: "SaaS",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 7,
        isPillar: false,
        publishedAt: new Date("2024-12-04"),
        createdAt: new Date("2024-12-04"),
      },
      {
        id: "7",
        title: "Web3 & Crypto Affiliate Opportunities",
        slug: "web3-crypto-affiliate-opportunities",
        excerpt: "Navigate the emerging Web3 landscape and discover high-paying cryptocurrency affiliate programs with massive potential.",
        content: "Complete content here...",
        author: "David Kim",
        category: "Web3",
        imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        readTime: 11,
        isPillar: false,
        publishedAt: new Date("2024-12-02"),
        createdAt: new Date("2024-12-02"),
      },
    ];

    posts.forEach(post => {
      this.blogPosts.set(post.slug, post);
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const normalizedUsername = username.toLowerCase().trim();
    return Array.from(this.users.values()).find(
      (user) => user.username.toLowerCase() === normalizedUsername,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const normalizedEmail = email.toLowerCase().trim();
    return Array.from(this.users.values()).find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    
    // Hash the password with bcrypt (cost factor 12 for strong security)
    const hashedPassword = await bcrypt.hash(insertUser.password, 12);
    
    // Normalize email for storage to ensure case-insensitive uniqueness
    const normalizedEmail = insertUser.email.toLowerCase().trim();
    
    const user: User = { 
      ...insertUser,
      email: normalizedEmail,
      password: hashedPassword,
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Blog post methods
  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort(
      (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime()
    );
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(slug);
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = {
      ...post,
      id,
      createdAt: new Date(),
      publishedAt: new Date(),
      isPillar: post.isPillar ?? false,
    };
    this.blogPosts.set(blogPost.slug, blogPost);
    return blogPost;
  }

  // Newsletter methods
  async subscribeToNewsletter(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const newsletter: Newsletter = {
      ...insertNewsletter,
      id,
      subscribedAt: new Date(),
    };
    this.newsletters.set(newsletter.email, newsletter);
    return newsletter;
  }

  async isEmailSubscribed(email: string): Promise<boolean> {
    return this.newsletters.has(email);
  }
}

export const storage = new MemStorage();
