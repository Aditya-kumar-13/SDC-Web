/**
 * Utility functions - Class name merging for Tailwind CSS
 */

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format date to relative time (e.g., "2 hours ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const now = new Date();
  const targetDate = typeof date === 'string' ? new Date(date) : date;
  const seconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  return targetDate.toLocaleDateString();
}

/**
 * Truncate text with ellipsis
 */
export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + '...' : str;
}

/**
 * Generate username from email
 */
export function generateUsername(email: string): string {
  const username = email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
  return username + Math.floor(Math.random() * 1000);
}

/**
 * Calculate skill match percentage between user and project
 */
export function calculateSkillMatch(userSkills: string[], requiredSkills: string[]): number {
  if (requiredSkills.length === 0) return 0;
  
  const matchCount = userSkills.filter(skill => 
    requiredSkills.some(required => 
      required.toLowerCase() === skill.toLowerCase()
    )
  ).length;
  
  return Math.round((matchCount / requiredSkills.length) * 100);
}
