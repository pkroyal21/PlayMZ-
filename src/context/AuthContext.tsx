"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { mockSignIn, mockSignUp } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string) => Promise<void>;
  signUp: (email: string, name: string) => Promise<void>;
  signOut: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // In a real app, you would check for a logged-in user here, e.g., from a cookie or localStorage
    // For this mock, we'll just set loading to false after a short delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const signIn = async (email: string) => {
    try {
      setLoading(true);
      const user = await mockSignIn(email);
      setUser(user);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Sign In Failed',
        description: 'Invalid credentials. Try "user@example.com".'
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, name: string) => {
    try {
      setLoading(true);
      const newUser = await mockSignUp(email, name);
      setUser(newUser);
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description: 'Could not create account. Please try again.'
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
