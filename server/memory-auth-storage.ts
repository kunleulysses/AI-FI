// Simple in-memory storage for auth demo purposes
export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  isPremium?: boolean;
  premiumUntil?: Date;
  preferences?: any;
  createdAt: Date;
}

export interface CreateUserData {
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

class MemoryAuthStorage {
  private users: Map<string, User> = new Map();
  private emailToId: Map<string, string> = new Map();
  private userIdCounter = 1;

  async createUser(userData: CreateUserData): Promise<User> {
    const id = this.userIdCounter.toString();
    this.userIdCounter++;

    const user: User = {
      id,
      username: userData.username,
      email: userData.email,
      password: userData.password,
      firstName: userData.firstName,
      lastName: userData.lastName,
      isPremium: false,
      createdAt: new Date(),
    };

    this.users.set(id, user);
    this.emailToId.set(userData.email.toLowerCase(), id);

    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const id = this.emailToId.get(email.toLowerCase());
    if (!id) return undefined;
    return this.users.get(id);
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);

    // Update email mapping if email changed
    if (updates.email && updates.email !== user.email) {
      this.emailToId.delete(user.email.toLowerCase());
      this.emailToId.set(updates.email.toLowerCase(), id);
    }

    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }
}

// The optional local workspace persists identities so dataset ownership survives restarts.
class JournalAuthStorage extends MemoryAuthStorage {
  private db: import('node:sqlite').DatabaseSync;

  constructor(file: string) {
    super();
    const { DatabaseSync } = process.getBuiltinModule('node:sqlite') as typeof import('node:sqlite');
    this.db = new DatabaseSync(file);
    this.db.exec('PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS journal_users (id TEXT PRIMARY KEY, email TEXT NOT NULL COLLATE NOCASE UNIQUE, record TEXT NOT NULL)');
  }

  private decode(row?: { record: string }): User | undefined {
    if (!row) return undefined;
    const data = JSON.parse(row.record);
    return { ...data, createdAt: new Date(data.createdAt) };
  }

  async createUser(data: CreateUserData): Promise<User> {
    const user = { ...data, id: crypto.randomUUID(), createdAt: new Date(), isPremium: false };
    this.db.prepare('INSERT INTO journal_users VALUES (?, ?, ?)').run(user.id, data.email, JSON.stringify(user));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return this.decode(this.db.prepare('SELECT record FROM journal_users WHERE email=?').get(email) as {record: string} | undefined);
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.decode(this.db.prepare('SELECT record FROM journal_users WHERE id=?').get(id) as {record: string} | undefined);
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const original = await this.getUserById(id);
    if (!original) return undefined;
    const updated = { ...original, ...updates, id };
    this.db.prepare('UPDATE journal_users SET email=?, record=? WHERE id=?').run(updated.email, JSON.stringify(updated), id);
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return this.db.prepare('SELECT record FROM journal_users').all().map(row => this.decode(row as {record: string})!);
  }
}

export const memoryAuthStorage = process.env.AIFI_JOURNAL_DB
  ? new JournalAuthStorage(process.env.AIFI_JOURNAL_DB)
  : new MemoryAuthStorage();
