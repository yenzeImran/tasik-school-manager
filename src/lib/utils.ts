// import { clsx, type ClassValue } from "clsx";
// import { twMerge } from "tailwind-merge";
// import { randomUUID } from "crypto";

// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs));
// }

// export function generateId(): string {
//   return randomUUID();
// }

// export function getInitials(firstName: string, lastName: string): string {
//   return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
// }

// export function formatDate(date: Date): string {
//   return new Date(date).toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//   });
// }

// export function formatDateTime(date: Date): string {
//   return new Date(date).toLocaleDateString("en-US", {
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// }
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  // Browser environment with crypto support
  if (typeof window !== 'undefined' && window.crypto) {
    return window.crypto.randomUUID();
  }
  
  // Node.js environment
  if (typeof require !== 'undefined') {
    try {
      return require('crypto').randomUUID();
    } catch (e) {
      // Fall through to the polyfill
    }
  }
  
  // Fallback polyfill
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}