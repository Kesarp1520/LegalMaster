import { type User, type InsertUser, type Document, type InsertDocument, type Law, type InsertLaw, users, documents, laws } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Document methods
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByUser(userId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocumentSimplification(id: string, simplifiedText: string, highlights: any): Promise<Document | undefined>;
  
  // Law methods
  getAllLaws(): Promise<Law[]>;
  getLawsByCategory(category: string): Promise<Law[]>;
  searchLaws(query: string): Promise<Law[]>;
  getLawBySection(section: string): Promise<Law | undefined>;
  createLaw(law: InsertLaw): Promise<Law>;
  updateLawSimplification(id: string, simplifiedExplanation: string): Promise<Law | undefined>;
}

export class DatabaseStorage implements IStorage {
  constructor() {
    this.initializeLaws();
  }

  private async initializeLaws() {
    const initialLaws: Array<Omit<Law, 'id'>> = [
      {
        category: "Constitutional Law",
        title: "Freedom of Speech",
        section: "Article 19",
        description: "Protection of freedom of speech and expression",
        content: "All citizens shall have the right to freedom of speech and expression.",
        simplifiedExplanation: null,
      },
      {
        category: "Constitutional Law",
        title: "Right to Life",
        section: "Article 21",
        description: "Right to life and personal liberty",
        content: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
        simplifiedExplanation: null,
      },
      {
        category: "Constitutional Law",
        title: "Equality",
        section: "Article 14",
        description: "Right to equality before law",
        content: "The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
        simplifiedExplanation: null,
      },
      {
        category: "Criminal Law",
        title: "Cheating",
        section: "Section 420",
        description: "Dishonestly inducing delivery of property",
        content: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
        simplifiedExplanation: null,
      },
      {
        category: "Criminal Law",
        title: "Murder",
        section: "Section 302",
        description: "Punishment for murder",
        content: "Whoever commits murder shall be punished with death, or imprisonment for life, and shall also be liable to fine.",
        simplifiedExplanation: null,
      },
      {
        category: "Corporate Law",
        title: "Company Definition",
        section: "Section 2(20)",
        description: "Definition of company under Companies Act",
        content: "Company means a company incorporated under this Act or under any previous company law.",
        simplifiedExplanation: null,
      },
      {
        category: "Corporate Law",
        title: "Director Disqualification",
        section: "Section 164",
        description: "Disqualifications for appointment as director",
        content: "A person shall not be eligible for appointment as a director of a company, if he has been convicted by a court of any offence, whether involving moral turpitude or otherwise, and sentenced in respect thereof to imprisonment for not less than six months and a period of five years has not elapsed from the date of expiry of the sentence.",
        simplifiedExplanation: null,
      },
    ];

    // Check if laws already exist in database to avoid duplicates
    const existingLaws = await db.select().from(laws).limit(1);
    if (existingLaws.length === 0) {
      // Insert initial laws into database
      await db.insert(laws).values(initialLaws.map(law => ({
        ...law,
        id: randomUUID()
      })));
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Document methods
  async getDocument(id: string): Promise<Document | undefined> {
    const [document] = await db.select().from(documents).where(eq(documents.id, id));
    return document || undefined;
  }

  async getDocumentsByUser(userId: string): Promise<Document[]> {
    return await db.select().from(documents).where(eq(documents.userId, userId));
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const [document] = await db.insert(documents).values(insertDocument).returning();
    return document;
  }

  async updateDocumentSimplification(id: string, simplifiedText: string, highlights: any): Promise<Document | undefined> {
    const [updated] = await db.update(documents)
      .set({ simplifiedText, highlights })
      .where(eq(documents.id, id))
      .returning();
    return updated || undefined;
  }

  // Law methods
  async getAllLaws(): Promise<Law[]> {
    return await db.select().from(laws);
  }

  async getLawsByCategory(category: string): Promise<Law[]> {
    return await db.select().from(laws).where(eq(laws.category, category));
  }

  async searchLaws(query: string): Promise<Law[]> {
    return await db.select().from(laws).where(
      or(
        ilike(laws.title, `%${query}%`),
        ilike(laws.section, `%${query}%`),
        ilike(laws.description, `%${query}%`),
        ilike(laws.content, `%${query}%`)
      )
    );
  }

  async getLawBySection(section: string): Promise<Law | undefined> {
    const [law] = await db.select().from(laws).where(ilike(laws.section, section));
    return law || undefined;
  }

  async createLaw(insertLaw: InsertLaw): Promise<Law> {
    const [law] = await db.insert(laws).values(insertLaw).returning();
    return law;
  }

  async updateLawSimplification(id: string, simplifiedExplanation: string): Promise<Law | undefined> {
    const [updated] = await db.update(laws)
      .set({ simplifiedExplanation })
      .where(eq(laws.id, id))
      .returning();
    return updated || undefined;
  }
}

export const storage = new DatabaseStorage();
