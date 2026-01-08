import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError, of } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { 
  SignupRequest, 
  SignupResponse, 
  LoginRequest, 
  LoginResponse,
  UserProfile,
  EmailVerificationRequest,
  EmailVerificationResponse,
  ResendVerificationRequest
} from './auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  // Configuration
  private readonly API_URL = 'https://api.hireme.com/api/v1'; // Change to your API
  private readonly TOKEN_KEY = 'hireme_access_token';
  private readonly REFRESH_TOKEN_KEY = 'hireme_refresh_token';
  private readonly USER_KEY = 'hireme_user';
  private readonly TOKEN_EXPIRY_KEY = 'hireme_token_expiry';

  // State Management
  private currentUserSubject = new BehaviorSubject<UserProfile | null>(this.getStoredUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasValidToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  // ===============================
  // PUBLIC API
  // ===============================

  get currentUser(): UserProfile | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  /**
   * Sign up new user
   * @param data - User signup data
   * @returns Promise with signup response
   */
  async signup(data: SignupRequest): Promise<SignupResponse> {
    try {
      // Validate data before sending
      this.validateSignupData(data);

      const response = await this.http.post<SignupResponse>(
        `${this.API_URL}/auth/signup`,
        data
      ).toPromise();

      if (!response) {
        throw new Error('No response from server');
      }

      // Log successful signup for analytics
      this.logEvent('signup_success', { email: data.email });

      return response;
    } catch (error) {
      this.logEvent('signup_error', { error });
      throw this.handleError(error);
    }
  }

  /**
   * Login user
   * @param credentials - Login credentials
   * @returns Promise with login response
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await this.http.post<LoginResponse>(
        `${this.API_URL}/auth/login`,
        credentials
      ).toPromise();

      if (!response?.success || !response.data) {
        throw new Error(response?.message || 'Login failed');
      }

      // Store authentication data
      this.setAuthData(response.data);

      // Update state
      this.currentUserSubject.next(response.data.user);
      this.isAuthenticatedSubject.next(true);

      // Log successful login
      this.logEvent('login_success', { userId: response.data.user.id });

      return response;
    } catch (error) {
      this.logEvent('login_error', { error });
      throw this.handleError(error);
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      const refreshToken = this.getRefreshToken();
      
      if (refreshToken) {
        // Notify backend about logout
        await this.http.post(`${this.API_URL}/auth/logout`, { refreshToken }).toPromise();
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage
      this.clearAuthData();

      // Update state
      this.currentUserSubject.next(null);
      this.isAuthenticatedSubject.next(false);

      // Log logout
      this.logEvent('logout');

      // Redirect to login
      this.router.navigate(['/auth/login']);
    }
  }

  /**
   * Verify email with token
   * @param token - Verification token from email
   */
  async verifyEmail(token: string): Promise<EmailVerificationResponse> {
    try {
      const response = await this.http.post<EmailVerificationResponse>(
        `${this.API_URL}/auth/verify-email`,
        { token } as EmailVerificationRequest
      ).toPromise();

      if (!response) {
        throw new Error('No response from server');
      }

      this.logEvent('email_verified');
      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Resend verification email
   * @param email - User email
   */
  async resendVerificationEmail(email: string): Promise<SignupResponse> {
    try {
      const response = await this.http.post<SignupResponse>(
        `${this.API_URL}/auth/resend-verification`,
        { email } as ResendVerificationRequest
      ).toPromise();

      if (!response) {
        throw new Error('No response from server');
      }

      return response;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Check if email already exists
   * @param email - Email to check
   * @returns Promise<boolean>
   */
  async checkEmailExists(email: string): Promise<boolean> {
    try {
      const response = await this.http.get<{ exists: boolean }>(
        `${this.API_URL}/auth/check-email`,
        { params: { email } }
      ).toPromise();

      return response?.exists || false;
    } catch (error) {
      console.error('Email check error:', error);
      return false;
    }
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await this.http.post<LoginResponse>(
        `${this.API_URL}/auth/refresh`,
        { refreshToken }
      ).toPromise();

      if (!response?.data?.accessToken) {
        throw new Error('Failed to refresh token');
      }

      // Update tokens
      this.setToken(response.data.accessToken);
      if (response.data.refreshToken) {
        this.setRefreshToken(response.data.refreshToken);
      }

      return response.data.accessToken;
    } catch (error) {
      this.logout();
      throw this.handleError(error);
    }
  }

  /**
   * Get current user profile from backend
   */
  async getUserProfile(): Promise<UserProfile> {
    try {
      const response = await this.http.get<{ data: UserProfile }>(
        `${this.API_URL}/auth/profile`
      ).toPromise();

      if (!response?.data) {
        throw new Error('No user data received');
      }

      // Update stored user
      this.setUser(response.data);
      this.currentUserSubject.next(response.data);

      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // ===============================
  // PRIVATE HELPERS
  // ===============================

  private validateSignupData(data: SignupRequest): void {
    if (!data.fullName || data.fullName.trim().length < 3) {
      throw new Error('Full name must be at least 3 characters');
    }

    if (!data.email || !this.isValidEmail(data.email)) {
      throw new Error('Invalid email address');
    }

    if (!data.phone || !this.isValidPhone(data.phone)) {
      throw new Error('Invalid phone number');
    }

    if (!data.password || data.password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
  }

  private isValidEmail(email: string): boolean {
    const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    return regex.test(email);
  }

  private isValidPhone(phone: string): boolean {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 15;
  }

  // Token Management
  private getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }

  private getStoredUser(): UserProfile | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  private setUser(user: UserProfile): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  private setAuthData(data: LoginResponse['data']): void {
    if (!data) return;

    this.setToken(data.accessToken);
    this.setRefreshToken(data.refreshToken);
    this.setUser(data.user);

    // Store token expiry
    const expiryTime = Date.now() + (data.expiresIn * 1000);
    localStorage.setItem(this.TOKEN_EXPIRY_KEY, expiryTime.toString());
  }

  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.TOKEN_EXPIRY_KEY);
  }

  private hasValidToken(): boolean {
    const token = this.getToken();
    if (!token) return false;

    const expiry = localStorage.getItem(this.TOKEN_EXPIRY_KEY);
    if (!expiry) return false;

    return Date.now() < parseInt(expiry);
  }

  // Error Handling
  private handleError(error: any): Error {
    let errorMessage = 'An unexpected error occurred';

    if (error instanceof HttpErrorResponse) {
      switch (error.status) {
        case 400:
          errorMessage = error.error?.message || 'Invalid request data';
          break;
        case 401:
          errorMessage = 'Invalid email or password';
          break;
        case 403:
          errorMessage = 'Access denied';
          break;
        case 404:
          errorMessage = 'Resource not found';
          break;
        case 409:
          errorMessage = error.error?.message || 'Email already exists';
          break;
        case 422:
          errorMessage = error.error?.message || 'Validation error';
          break;
        case 429:
          errorMessage = 'Too many requests. Please try again later';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later';
          break;
        default:
          errorMessage = error.error?.message || errorMessage;
      }
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }

    return { ...error, message: errorMessage, status: error.status };
  }

  // Analytics/Logging
  private logEvent(eventName: string, data?: any): void {
    // Implement your analytics logging here
    console.log(`[AUTH] ${eventName}`, data);
  }
}