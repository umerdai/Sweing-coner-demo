import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string;
          role: 'customer' | 'admin' | 'staff';
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone: string;
          role?: 'customer' | 'admin' | 'staff';
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string;
          role?: 'customer' | 'admin' | 'staff';
          created_at?: string;
        };
      };
      branches: {
        Row: {
          id: string;
          name: string;
          address: string;
          lat: number;
          lng: number;
          phone: string;
          opening_hours: Record<string, any>;
          services: string[];
          pickup_delivery: boolean;
          images: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          address: string;
          lat: number;
          lng: number;
          phone: string;
          opening_hours: Record<string, any>;
          services: string[];
          pickup_delivery?: boolean;
          images?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          address?: string;
          lat?: number;
          lng?: number;
          phone?: string;
          opening_hours?: Record<string, any>;
          services?: string[];
          pickup_delivery?: boolean;
          images?: string[];
          created_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          key: string;
          title: string;
          category: string;
          description: string;
          price_from: number;
          duration_range: string;
          price_tiers: Record<string, any>[];
          faq: Record<string, any>[];
          gallery: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          title: string;
          category: string;
          description: string;
          price_from: number;
          duration_range: string;
          price_tiers: Record<string, any>[];
          faq?: Record<string, any>[];
          gallery?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          title?: string;
          category?: string;
          description?: string;
          price_from?: number;
          duration_range?: string;
          price_tiers?: Record<string, any>[];
          faq?: Record<string, any>[];
          gallery?: string[];
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          user_id: string;
          branch_id: string;
          service_key: string;
          status: 'pending' | 'confirmed' | 'in_progress' | 'ready' | 'completed' | 'cancelled';
          measurements: Record<string, any>;
          photos: string[];
          pickup_requested: boolean;
          price: number;
          payment_status: 'pending' | 'paid' | 'refunded';
          created_at: string;
          scheduled_at: string;
          notes: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          branch_id: string;
          service_key: string;
          status?: 'pending' | 'confirmed' | 'in_progress' | 'ready' | 'completed' | 'cancelled';
          measurements: Record<string, any>;
          photos?: string[];
          pickup_requested?: boolean;
          price: number;
          payment_status?: 'pending' | 'paid' | 'refunded';
          created_at?: string;
          scheduled_at: string;
          notes?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          branch_id?: string;
          service_key?: string;
          status?: 'pending' | 'confirmed' | 'in_progress' | 'ready' | 'completed' | 'cancelled';
          measurements?: Record<string, any>;
          photos?: string[];
          pickup_requested?: boolean;
          price?: number;
          payment_status?: 'pending' | 'paid' | 'refunded';
          created_at?: string;
          scheduled_at?: string;
          notes?: string;
        };
      };
      portfolio: {
        Row: {
          id: string;
          title: string;
          category: string;
          before_image: string;
          after_image: string;
          description: string;
          tags: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          category: string;
          before_image: string;
          after_image: string;
          description: string;
          tags?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          category?: string;
          before_image?: string;
          after_image?: string;
          description?: string;
          tags?: string[];
          created_at?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          name: string;
          text: string;
          rating: number;
          branch_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          text: string;
          rating: number;
          branch_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          text?: string;
          rating?: number;
          branch_id?: string;
          created_at?: string;
        };
      };
      blog_posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          body: string;
          cover_image: string;
          tags: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          body: string;
          cover_image: string;
          tags?: string[];
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          body?: string;
          cover_image?: string;
          tags?: string[];
          created_at?: string;
        };
      };
    };
  };
};