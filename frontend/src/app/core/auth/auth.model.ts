export interface SignupRequest {
  fullName: string;
  email: string;
  phone: string;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  skill: string;
  password: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data?: {
    userId: string;
    email: string;
    requiresVerification: boolean;
    verificationEmailSent: boolean;
  };
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    user: UserProfile;
  };
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  skill: string;
  role: 'admin' | 'recruiter' | 'jobseeker';
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailVerificationRequest {
  token: string;
}

export interface EmailVerificationResponse {
  success: boolean;
  message: string;
}

export interface ResendVerificationRequest {
  email: string;
}