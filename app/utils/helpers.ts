import { ApiResponse } from "@/app/types";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { format } from "date-fns";

// ==================== CLASS NAME UTILITIES ====================
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ==================== FORMATTING UTILITIES ====================
export const formatCurrency = (
  amount: number,
  currency: string = "INR",
): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (
  date: string | Date,
  formatStr: string = "PPP",
): string => {
  return format(new Date(date), formatStr);
};

export const formatDateTime = (date: string | Date): string => {
  return format(new Date(date), "PPp");
};

export const slugify = (str: string): string => {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const generateBookingNumber = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `EDB-${timestamp}-${random}`;
};

// ==================== VALIDATION UTILITIES ====================
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^[6-9]\d{9}$/; // Indian phone numbers
  return phoneRegex.test(phone.replace(/[^\d]/g, ""));
};

export const isValidPincode = (pincode: string): boolean => {
  return /^\d{6}$/.test(pincode.replace(/[^\d]/g, ""));
};

export const isValidPassword = (password: string): boolean => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special char
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

// ==================== ERROR HANDLING ====================
export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public details?: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const handleError = (error: unknown): ApiResponse<null> => {
  if (error instanceof AppError) {
    return {
      success: false,
      message: error.message,
      error: error.details || error.message,
      statusCode: error.statusCode,
    };
  }

  if (error instanceof Error) {
    return {
      success: false,
      message: "An error occurred",
      error: error.message,
      statusCode: 500,
    };
  }

  return {
    success: false,
    message: "An unexpected error occurred",
    error: "Unknown error",
    statusCode: 500,
  };
};

// ==================== API RESPONSE UTILITIES ====================
export const createApiResponse = <T>(
  success: boolean,
  data?: T,
  message?: string,
  statusCode: number = 200,
): ApiResponse<T> => {
  return {
    success,
    data,
    message,
    statusCode,
  };
};

// ==================== DATE UTILITIES ====================
export const getUpcomingDates = (days: number = 30): Date[] => {
  const dates: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 1; i <= days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    dates.push(date);
  }

  return dates;
};

export const isValidBookingDate = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
};

// ==================== STORAGE UTILITIES ====================
export const getFromLocalStorage = (key: string): any => {
  try {
    if (typeof window !== "undefined") {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : null;
    }
  } catch (error) {
    console.error(`Error reading from localStorage: ${key}`, error);
  }
  return null;
};

export const saveToLocalStorage = (key: string, value: any): void => {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (error) {
    console.error(`Error saving to localStorage: ${key}`, error);
  }
};

export const removeFromLocalStorage = (key: string): void => {
  try {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error(`Error removing from localStorage: ${key}`, error);
  }
};

// ==================== ARRAY UTILITIES ====================
export const chunk = <T>(array: T[], size: number): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

export const unique = <T>(array: T[]): T[] => {
  return [...new Set(array)];
};

// ==================== PAGINATION UTILITIES ====================
export const getPaginationParams = (page: number = 1, limit: number = 10) => {
  const validPage = Math.max(1, page);
  const skip = (validPage - 1) * limit;
  return { page: validPage, limit, skip };
};

// ==================== TIME SLOTS ====================
export const TIME_SLOTS = [
  {
    id: "morning",
    label: "Morning (6 AM - 12 PM)",
    value: "morning",
  },
  {
    id: "afternoon",
    label: "Afternoon (12 PM - 6 PM)",
    value: "afternoon",
  },
  {
    id: "evening",
    label: "Evening (6 PM - 10 PM)",
    value: "evening",
  },
  {
    id: "night",
    label: "Night (10 PM - 2 AM)",
    value: "night",
  },
];

// ==================== CATEGORIES ====================
export const CATEGORIES = [
  { id: "birthday", label: "Birthday", color: "#FF4D6D" },
  { id: "anniversary", label: "Anniversary", color: "#FFD166" },
  { id: "baby-shower", label: "Baby Shower", color: "#FFC2D1" },
  { id: "romantic", label: "Romantic Dinner", color: "#FF6B88" },
  { id: "proposal", label: "Proposal Setup", color: "#FF4D6D" },
  { id: "corporate", label: "Corporate Events", color: "#4A4A4A" },
];

export const getCategoryLabel = (categoryId: string): string => {
  const category = CATEGORIES.find((cat) => cat.id === categoryId);
  return category?.label || categoryId;
};

export const getCategoryColor = (categoryId: string): string => {
  const category = CATEGORIES.find((cat) => cat.id === categoryId);
  return category?.color || "#FF4D6D";
};

// ==================== BOOKING STATUS ====================
export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  pending: "Pending Confirmation",
  confirmed: "Confirmed",
  "in-progress": "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const PAYMENT_STATUS = {
  PENDING: "pending",
  COMPLETED: "completed",
  FAILED: "failed",
  REFUNDED: "refunded",
};
