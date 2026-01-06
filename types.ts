
import React from 'react';

export interface PlanFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface PricingPlan {
  id: number;
  name: string;
  price: string;
  features: PlanFeature[];
  discount?: string;
  recommended?: boolean;
  whatsappLink?: string;
}

export interface Service {
  id: number;
  title: string;
  icon: React.ElementType;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
}

// Dashboard Types
export type DashboardView = 'landing' | 'admin';
export type AdminTab = 'master' | 'clients' | 'production' | 'deliveries' | 'finance' | 'traffic' | 'internal' | 'notes' | 'messages';
// Fix: Defining ClientTab type which was missing and causing an error in ClientPanel.tsx
export type ClientTab = 'dashboard' | 'library' | 'calendar' | 'requests' | 'finance' | 'support' | 'profile';

// Auth & Data Types
export interface UserSession {
  username: string;
  role: 'admin';
  name: string;
}

export interface ClientData {
  id: number;
  name: string;
  plan: string;
  status: 'Ativo' | 'Pendente' | 'Novo' | 'Inativo';
  contact: string;
}
