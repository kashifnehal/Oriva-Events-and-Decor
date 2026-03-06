// Type definitions for the Event Decoration Booking Platform

// ==================== USER TYPES ====================
export interface UserSession {
  id: string;
  name?: string | null;
  email: string;
  image?: string | null;
  role: "customer" | "admin";
  emailVerified?: boolean;
}

// ==================== PRODUCT TYPES ====================
export interface IProduct {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  price: number;
  originalPrice?: number;
  category:
    | "birthday"
    | "anniversary"
    | "baby-shower"
    | "romantic"
    | "proposal"
    | "corporate";
  images: string[];
  thumbnail?: string;
  maxGuests?: number;
  duration?: string;
  inclusions: string[];
  rating: number;
  ratingCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  searchQuery?: string;
  page?: number;
  limit?: number;
}

// ==================== CART TYPES ====================
export interface ICartItem {
  id: string;
  productId: string;
  product: IProduct;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICart {
  id: string;
  userId: string;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CartStore {
  items: ICartItem[];
  addItem: (product: IProduct, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

// ==================== BOOKING TYPES ====================
export interface IBooking {
  id: string;
  bookingNumber: string;
  userId: string;
  productId: string;

  city: string;
  date: Date;
  timeSlot: "morning" | "afternoon" | "evening" | "night";
  address: string;
  specialInstructions?: string;

  basePrice: number;
  discountApplied: number;
  finalPrice: number;

  paymentId?: string;
  paymentMethod?: "stripe" | "razorpay" | "manual";
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
  paidAt?: Date;

  status: "pending" | "confirmed" | "in-progress" | "completed" | "cancelled";
  cancelReason?: string;

  product?: IProduct;
  user?: UserSession;

  createdAt: Date;
  updatedAt: Date;
}

export interface BookingFormData {
  city: string;
  date: string;
  timeSlot: string;
  address: string;
  specialInstructions?: string;
}

// ==================== REVIEW TYPES ====================
export interface IReview {
  id: string;
  rating: number;
  comment?: string;
  productId: string;
  userId: string;
  product?: IProduct;
  user?: UserSession;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== CITY TYPES ====================
export interface ICity {
  id: string;
  name: string;
  slug: string;
  state: string;
  latitude?: number;
  longitude?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== ADDRESS TYPES ====================
export interface IAddress {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== PAYMENT TYPES ====================
export interface CreatePaymentIntentData {
  amount: number;
  bookingId: string;
  currency: string;
  description: string;
}

export interface StripePaymentData {
  id: string;
  object: string;
  amount: number;
  amount_capturable: number;
  amount_details: object;
  amount_received: number;
  application: string | null;
  application_fee: string | null;
  application_fee_amount: string | null;
  automatic_payment_methods: object | null;
  canceled_at: string | null;
  cancellation_reason: string | null;
  capture_method: string;
  charges: object;
  client_secret: string;
  confirmation_method: string;
  created: number;
  currency: string;
  customer: string | null;
  description: string | null;
  last_payment_error: object | null;
  livemode: boolean;
  next_action: object | null;
  on_behalf_of: string | null;
  payment_method: string | null;
  payment_method_types: string[];
  processing: object | null;
  receipt_email: string | null;
  review: string | null;
  setup_future_usage: string | null;
  shipping: object | null;
  statement_descriptor: string | null;
  statement_descriptor_suffix: string | null;
  status: string;
  transfer_data: object | null;
  transfer_group: string | null;
}

// ==================== API RESPONSE TYPES ====================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  statusCode: number;
}

// ==================== PAGINATION TYPES ====================
export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// ==================== COUPON TYPES ====================
export interface ICoupon {
  id: string;
  code: string;
  description?: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  maxUseCount?: number;
  usedCount: number;
  minOrderValue?: number;
  validFrom: Date;
  validTo: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ==================== HERO SECTION TYPES ====================
export interface HeroSection {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
  ctaLink: string;
}

// ==================== FORM TYPES ====================
export interface SignUpFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface ResetPasswordFormData {
  password: string;
  confirmPassword: string;
  token: string;
}

// ==================== ANALYTICS TYPES ====================
export interface AnalyticsEvent {
  event:
    | "page_view"
    | "product_click"
    | "booking_created"
    | "payment_completed"
    | "review_posted";
  userId?: string;
  productId?: string;
  bookingId?: string;
  metadata?: Record<string, any>;
}
