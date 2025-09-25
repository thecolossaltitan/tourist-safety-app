import { 
  type User, 
  type InsertUser,
  type Tourist,
  type InsertTourist,
  type EmergencyResponse,
  type InsertEmergencyResponse,
  type GeofenceZone,
  type InsertGeofenceZone,
  type IncidentLog
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Tourist methods
  getTourists(): Promise<Tourist[]>;
  getTourist(id: string): Promise<Tourist | undefined>;
  createTourist(tourist: InsertTourist): Promise<Tourist>;
  updateTourist(id: string, updates: Partial<Tourist>): Promise<Tourist | undefined>;
  
  // Emergency Response methods
  getEmergencyResponses(): Promise<EmergencyResponse[]>;
  createEmergencyResponse(response: InsertEmergencyResponse): Promise<EmergencyResponse>;
  updateEmergencyResponse(id: string, updates: Partial<EmergencyResponse>): Promise<EmergencyResponse | undefined>;
  
  // Geofence methods
  getGeofenceZones(): Promise<GeofenceZone[]>;
  createGeofenceZone(zone: InsertGeofenceZone): Promise<GeofenceZone>;
  
  // Incident Log methods
  getIncidentLogs(): Promise<IncidentLog[]>;
  createIncidentLog(log: Omit<IncidentLog, 'id'>): Promise<IncidentLog>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tourists: Map<string, Tourist>;
  private emergencyResponses: Map<string, EmergencyResponse>;
  private geofenceZones: Map<string, GeofenceZone>;
  private incidentLogs: Map<string, IncidentLog>;

  constructor() {
    this.users = new Map();
    this.tourists = new Map();
    this.emergencyResponses = new Map();
    this.geofenceZones = new Map();
    this.incidentLogs = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Tourist methods
  async getTourists(): Promise<Tourist[]> {
    return Array.from(this.tourists.values()).filter(t => t.isActive);
  }

  async getTourist(id: string): Promise<Tourist | undefined> {
    return this.tourists.get(id);
  }

  async createTourist(insertTourist: InsertTourist): Promise<Tourist> {
    const id = randomUUID();
    const tourist: Tourist = {
      ...insertTourist,
      id,
      lastLocationUpdate: new Date().toISOString(),
      anomalyDuration: 0,
      isActive: true
    };
    this.tourists.set(id, tourist);
    return tourist;
  }

  async updateTourist(id: string, updates: Partial<Tourist>): Promise<Tourist | undefined> {
    const tourist = this.tourists.get(id);
    if (!tourist) return undefined;
    
    const updatedTourist = { ...tourist, ...updates };
    this.tourists.set(id, updatedTourist);
    return updatedTourist;
  }

  // Emergency Response methods
  async getEmergencyResponses(): Promise<EmergencyResponse[]> {
    return Array.from(this.emergencyResponses.values());
  }

  async createEmergencyResponse(insertResponse: InsertEmergencyResponse): Promise<EmergencyResponse> {
    const id = randomUUID();
    const response: EmergencyResponse = {
      ...insertResponse,
      id,
      status: "Pending",
      dispatchTime: new Date().toISOString()
    };
    this.emergencyResponses.set(id, response);
    return response;
  }

  async updateEmergencyResponse(id: string, updates: Partial<EmergencyResponse>): Promise<EmergencyResponse | undefined> {
    const response = this.emergencyResponses.get(id);
    if (!response) return undefined;
    
    const updatedResponse = { ...response, ...updates };
    this.emergencyResponses.set(id, updatedResponse);
    return updatedResponse;
  }

  // Geofence methods
  async getGeofenceZones(): Promise<GeofenceZone[]> {
    return Array.from(this.geofenceZones.values());
  }

  async createGeofenceZone(insertZone: InsertGeofenceZone): Promise<GeofenceZone> {
    const id = randomUUID();
    const zone: GeofenceZone = { ...insertZone, id };
    this.geofenceZones.set(id, zone);
    return zone;
  }

  // Incident Log methods
  async getIncidentLogs(): Promise<IncidentLog[]> {
    return Array.from(this.incidentLogs.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }

  async createIncidentLog(insertLog: Omit<IncidentLog, 'id'>): Promise<IncidentLog> {
    const id = randomUUID();
    const log: IncidentLog = { ...insertLog, id };
    this.incidentLogs.set(id, log);
    return log;
  }

  // Initialize sample data for demonstration
  private initializeSampleData() {
    // Sample tourists with various risk levels and locations in different districts
    const sampleTourists: Omit<Tourist, 'id'>[] = [
      {
        name: "John Smith",
        passportNumber: "US123456789",
        currentDistrict: "Central District",
        latitude: 23.7749,
        longitude: 90.3649,
        riskLevel: "High",
        emergencyType: "Medical",
        lastLocationUpdate: new Date(Date.now() - 15 * 60000).toISOString(),
        anomalyDuration: 15,
        alertSource: "Anomaly Detection",
        isActive: true
      },
      {
        name: "Maria Garcia",
        passportNumber: "ES987654321",
        currentDistrict: "Old Town",
        latitude: 23.7849,
        longitude: 90.3749,
        riskLevel: "High",
        emergencyType: "Security",
        lastLocationUpdate: new Date(Date.now() - 8 * 60000).toISOString(),
        anomalyDuration: 8,
        alertSource: "User Report",
        reportDescription: "Being followed by suspicious individuals",
        isActive: true
      },
      {
        name: "David Chen",
        passportNumber: "CA456789123",
        currentDistrict: "Harbor District",
        latitude: 23.7649,
        longitude: 90.3549,
        riskLevel: "Medium",
        emergencyType: "Lost",
        lastLocationUpdate: new Date(Date.now() - 45 * 60000).toISOString(),
        anomalyDuration: 45,
        alertSource: "Anomaly Detection",
        isActive: true
      },
      {
        name: "Sarah Johnson",
        passportNumber: "GB789123456",
        currentDistrict: "Shopping District",
        latitude: 23.7949,
        longitude: 90.3849,
        riskLevel: "Low",
        emergencyType: null,
        lastLocationUpdate: new Date(Date.now() - 5 * 60000).toISOString(),
        anomalyDuration: 0,
        alertSource: "Anomaly Detection",
        isActive: true
      }
    ];

    sampleTourists.forEach(tourist => {
      const id = randomUUID();
      this.tourists.set(id, { ...tourist, id });
    });
  }
}

export const storage = new MemStorage();
