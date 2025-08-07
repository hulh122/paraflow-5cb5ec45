// Common types for WasteWise application

export interface User {
  id: string;
  name: string;
  email: string;
  ecoPoints: number;
  streak: number;
  rank?: number;
}

export interface WasteItem {
  id: string;
  name: string;
  category: string;
  type: string;
  ecoPoints: number;
  instructions: string[];
  recyclable: boolean;
}

export interface Coupon {
  id: string;
  title: string;
  description: string;
  cost: number;
  merchant: string;
  image: string;
  expiryDays?: number;
  redeemed?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  milestone: number;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  rank: number;
  avatar: string;
  lastActive: string;
}