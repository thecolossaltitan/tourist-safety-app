import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Risk levels for tourists and emergencies
export const riskLevelSchema = z.enum(["High", "Medium", "Low"]);
export type RiskLevel = z.infer<typeof riskLevelSchema>;

// Emergency types
export const emergencyTypeSchema = z.enum(["Medical", "Security", "Fire", "Natural Disaster", "Lost", "Other"]);
export type EmergencyType = z.infer<typeof emergencyTypeSchema>;

// Response status
export const responseStatusSchema = z.enum(["Pending", "Dispatched", "In Progress", "Resolved", "Cancelled"]);
export type ResponseStatus = z.infer<typeof responseStatusSchema>;

// Source of alert/report
export const alertSourceSchema = z.enum(["Anomaly Detection", "User Report"]);
export type AlertSource = z.infer<typeof alertSourceSchema>;

// Tourist data structure
export interface Tourist {
  id: string;
  name: string;
  passportNumber: string;
  currentDistrict: string;
  latitude: number;
  longitude: number;
  riskLevel: RiskLevel;
  emergencyType: EmergencyType | null;
  lastLocationUpdate: string;
  anomalyDuration: number; // in minutes
  alertSource: AlertSource;
  reportDescription?: string;
  isActive: boolean;
}

// Emergency response data
export interface EmergencyResponse {
  id: string;
  touristId: string;
  emergencyType: EmergencyType;
  responseType: "Ambulance" | "Police" | "Fire Brigade";
  status: ResponseStatus;
  dispatchTime: string;
  arrivalTime?: string;
  responseTeam?: string;
  notes?: string;
}

// Geofence zone data
export interface GeofenceZone {
  id: string;
  name: string;
  type: "High Risk" | "Medium Risk" | "Restricted";
  coordinates: Array<{lat: number; lng: number}>;
  alertSettings: {
    entryAlert: boolean;
    exitAlert: boolean;
  };
}

// Incident log entry
export interface IncidentLog {
  id: string;
  timestamp: string;
  touristId: string;
  touristName: string;
  passportNumber: string;
  location: string;
  emergencyType: EmergencyType;
  riskLevel: RiskLevel;
  alertSource: AlertSource;
  actionTaken: string;
  responseTeam: string;
  dispatchTime: string;
  arrivalTime?: string;
  resolutionStatus: ResponseStatus;
  notes: string;
  responseDuration?: number; // in minutes
}

// Insert schemas
export const insertTouristSchema = z.object({
  name: z.string().min(1),
  passportNumber: z.string().min(1),
  currentDistrict: z.string().min(1),
  latitude: z.number(),
  longitude: z.number(),
  riskLevel: riskLevelSchema,
  emergencyType: emergencyTypeSchema.nullable(),
  alertSource: alertSourceSchema,
  reportDescription: z.string().optional(),
});

export const insertEmergencyResponseSchema = z.object({
  touristId: z.string(),
  emergencyType: emergencyTypeSchema,
  responseType: z.enum(["Ambulance", "Police", "Fire Brigade"]),
  responseTeam: z.string().optional(),
  notes: z.string().optional(),
});

export const insertGeofenceZoneSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["High Risk", "Medium Risk", "Restricted"]),
  coordinates: z.array(z.object({
    lat: z.number(),
    lng: z.number()
  })),
  alertSettings: z.object({
    entryAlert: z.boolean(),
    exitAlert: z.boolean()
  })
});

export type InsertTourist = z.infer<typeof insertTouristSchema>;
export type InsertEmergencyResponse = z.infer<typeof insertEmergencyResponseSchema>;
export type InsertGeofenceZone = z.infer<typeof insertGeofenceZoneSchema>;

// Legacy user schema (keeping for compatibility)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
