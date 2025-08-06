import { 
  users, 
  cases,
  obEntries,
  licensePlates,
  passwordResetTokens
} from "../shared/schema.js";

export class MemStorage {
  constructor() {
    this.users = new Map();
    this.cases = new Map();
    this.obEntries = new Map();
    this.licensePlates = new Map();
    this.resetTokens = new Map();
    this.currentUserId = 1;
    this.currentCaseId = 1;
    this.currentOBId = 1;
    this.currentPlateId = 1;
    
    // Create default admin user
    this.createDefaultAdmin();
  }

  async createDefaultAdmin() {
    const adminUser = {
      id: this.currentUserId++,
      username: 'admin',
      email: 'admin@police.gov',
      password: 'admin123', // In production, this should be hashed
      firstName: 'System',
      lastName: 'Administrator',
      role: 'admin',
      badgeNumber: 'ADMIN001',
      department: 'IT',
      position: 'System Administrator',
      phone: '+1-555-0000',
      profileImage: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastLoginAt: null,
    };
    this.users.set(adminUser.id, adminUser);
  }

  // User operations
  async getUser(id) {
    return this.users.get(id);
  }

  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async getUserByEmail(email) {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser) {
    const id = this.currentUserId++;
    const user = { 
      ...insertUser, 
      id,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastLoginAt: null,
      profileImage: null
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id, updates) {
    const user = this.users.get(id);
    if (!user) throw new Error('User not found');
    
    const updatedUser = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id) {
    this.users.delete(id);
  }

  async updateLastLogin(id) {
    const user = this.users.get(id);
    if (user) {
      user.lastLoginAt = new Date();
      this.users.set(id, user);
    }
  }

  async getAllUsers() {
    return Array.from(this.users.values());
  }

  // Password reset operations
  async createPasswordResetToken(userId, token) {
    this.resetTokens.set(token, { 
      userId, 
      expiresAt: new Date(Date.now() + 3600000) // 1 hour
    });
  }

  async getPasswordResetToken(token) {
    const tokenData = this.resetTokens.get(token);
    if (!tokenData || tokenData.expiresAt < new Date()) {
      this.resetTokens.delete(token);
      return undefined;
    }
    return tokenData;
  }

  async deletePasswordResetToken(token) {
    this.resetTokens.delete(token);
  }

  async updateUserPassword(id, password) {
    const user = this.users.get(id);
    if (user) {
      user.password = password;
      user.updatedAt = new Date();
      this.users.set(id, user);
    }
  }

  // Case operations
  async getCases() {
    return Array.from(this.cases.values());
  }

  async getCase(id) {
    return this.cases.get(id);
  }

  async createCase(caseData) {
    const id = this.currentCaseId++;
    const caseNumber = `CASE-${new Date().getFullYear()}-${id.toString().padStart(3, '0')}`;
    const newCase = {
      ...caseData,
      id,
      caseNumber,
      assignedOfficerId: caseData.assignedOfficerId || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.cases.set(id, newCase);
    return newCase;
  }

  async updateCase(id, updates) {
    const existingCase = this.cases.get(id);
    if (!existingCase) throw new Error('Case not found');
    
    const updatedCase = { ...existingCase, ...updates, updatedAt: new Date() };
    this.cases.set(id, updatedCase);
    return updatedCase;
  }

  async deleteCase(id) {
    this.cases.delete(id);
  }

  // OB Entry operations
  async getOBEntries() {
    return Array.from(this.obEntries.values());
  }

  async getOBEntry(id) {
    return this.obEntries.get(id);
  }

  async createOBEntry(obData) {
    const id = this.currentOBId++;
    const obNumber = `OB/${new Date().getFullYear()}/${id.toString().padStart(4, '0')}`;
    const newEntry = {
      ...obData,
      id,
      obNumber,
      dateTime: new Date(),
      status: 'recorded',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.obEntries.set(id, newEntry);
    return newEntry;
  }

  async updateOBEntry(id, updates) {
    const existingEntry = this.obEntries.get(id);
    if (!existingEntry) throw new Error('OB Entry not found');
    
    const updatedEntry = { ...existingEntry, ...updates, updatedAt: new Date() };
    this.obEntries.set(id, updatedEntry);
    return updatedEntry;
  }

  async deleteOBEntry(id) {
    this.obEntries.delete(id);
  }

  // License Plate operations
  async getLicensePlates() {
    return Array.from(this.licensePlates.values());
  }

  async getLicensePlate(id) {
    return this.licensePlates.get(id);
  }

  async getLicensePlateByNumber(plateNumber) {
    return Array.from(this.licensePlates.values()).find(
      (plate) => plate.plateNumber === plateNumber
    );
  }

  async createLicensePlate(plateData) {
    const id = this.currentPlateId++;
    const newPlate = {
      ...plateData,
      id,
      ownerImage: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.licensePlates.set(id, newPlate);
    return newPlate;
  }

  async updateLicensePlate(id, updates) {
    const existingPlate = this.licensePlates.get(id);
    if (!existingPlate) throw new Error('License plate not found');
    
    const updatedPlate = { ...existingPlate, ...updates, updatedAt: new Date() };
    this.licensePlates.set(id, updatedPlate);
    return updatedPlate;
  }

  async deleteLicensePlate(id) {
    this.licensePlates.delete(id);
  }
}

export const storage = new MemStorage();