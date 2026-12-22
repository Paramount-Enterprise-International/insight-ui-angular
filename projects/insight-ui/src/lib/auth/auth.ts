import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { IApiService } from '../api/api';
import { getAuthEndpointPath, I_AUTH_CONFIG, requireIdentityHost } from './auth-config';

/**
 * Prefix of the sessionStorage keys written by the former browser-only login
 * lockout (removed). Login lockout is enforced by the identity server only;
 * leftover keys are deleted once when the service is created.
 */
const LEGACY_LOCK_STORAGE_PREFIX = 'iam.mock.login_lockout';

/** Delete leftover keys of the former browser-only login lockout. Never throws. */
function clearLegacyLockoutKeys(): void {
  try {
    if (typeof sessionStorage === 'undefined') {
      return;
    }
    const keys: string[] = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key?.startsWith(LEGACY_LOCK_STORAGE_PREFIX)) {
        keys.push(key);
      }
    }
    keys.forEach((key) => sessionStorage.removeItem(key));
  } catch {
    // Storage not available (private mode, blocked site data): nothing to clean.
  }
}

/**
 * Unified login response. When MFA is required, only `mfa*` fields are set and
 * `accessToken` is absent. Once MFA is verified, `accessToken`/`expiresIn`/
 * `user` are populated and `mfaRequired` is false/absent.
 */
export type ILoginResponse = {
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  user?: IAuthUser;

  mfaRequired?: boolean;
  mfaStep?: 'CHALLENGE' | 'ENROLL';
  mfaSessionId?: string;
  qrCodeUri?: string;
  secret?: string;

  passwordExpired?: boolean;
  changePasswordToken?: string;
  requiresV2Challenge?: boolean;
};

export type IMfaChallengeResponse = {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  user: IAuthUser;
};

export type IRefreshResponse = {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
};

/** User claims decoded from the access token / returned by the backend. */
export type IAuthUser = {
  sub: string;
  email: string;
  name: string;
  roles: string[];
  userType: 'internal' | 'external';
};

export type IForgotPasswordResponse = {
  message: string;
  token?: string;
  link?: string;
};

export type IValidateResetTokenResponse = {
  valid: boolean;
  reason?: 'invalid' | 'expired' | 'used';
  email?: string;
};

export type IResetPasswordResponse = {
  success: boolean;
  message: string;
  reason?: 'invalid' | 'expired' | 'used' | 'history';
};

/**
 * Auth facade against the configured identity host (`api.identity`) - typically
 * a Mode-2 proxy (Keycloak is never exposed to the frontend) or an app's own
 * BFF. Endpoint paths are relative and come from `config.endpoints` (defaults
 * match the platform/BFF contract). MFA/password methods are identity-owner
 * routes and stay fixed.
 *
 * @overridable - consumers may provide `{ provide: IAuthService, useClass: ... }`.
 */
@Injectable({ providedIn: 'root' })
export class IAuthService {
  private readonly api = inject(IApiService);
  private readonly config = inject(I_AUTH_CONFIG);

  constructor() {
    clearLegacyLockoutKeys();
  }

  private get identityUrl(): string {
    return requireIdentityHost(this.config);
  }

  /**
   * Log in against the identity host. Failed-login lockout is enforced by the
   * server only: a locked account answers 423 with `retryAfter` (seconds) in
   * the body, which is passed through unchanged.
   */
  login(
    username: string,
    password: string,
    recaptchaToken?: string,
    isChallengeResponse?: boolean,
  ): Observable<ILoginResponse> {
    return this.api.post<ILoginResponse>(getAuthEndpointPath(this.config, 'login'), {
      username,
      password,
      recaptchaToken,
      isChallengeResponse: isChallengeResponse ?? false,
    });
  }

  /** Silently refresh the access token via the HttpOnly session cookie. */
  refresh(): Observable<IRefreshResponse> {
    return this.api.post<IRefreshResponse>(getAuthEndpointPath(this.config, 'refresh'), {});
  }

  /** Clear the server-side session and expire the HttpOnly session cookie. */
  logout(refreshToken?: string): Observable<void> {
    return this.api
      .post<void>(getAuthEndpointPath(this.config, 'logout'), { refreshToken })
      .pipe(map(() => undefined));
  }

  /** Exchange a short-lived `at=` auth token for a full session (cross-app handoff). */
  exchangeAuthToken(authToken: string): Observable<ILoginResponse> {
    return this.api.post<ILoginResponse>(
      getAuthEndpointPath(this.config, 'exchange'),
      {},
      { headers: { Authorization: authToken } },
    );
  }

  /** Verify the MFA TOTP code during a login challenge. */
  verifyMfaChallenge(mfaSessionId: string, totpCode: string): Observable<IMfaChallengeResponse> {
    return this.api.post<IMfaChallengeResponse>('/auth/mfa/verify', { mfaSessionId, totpCode });
  }

  /** Verify the TOTP code during first-time MFA enrollment (forced at login). */
  verifyMfaEnroll(mfaSessionId: string, totpCode: string): Observable<IMfaChallengeResponse> {
    return this.api.post<IMfaChallengeResponse>('/auth/mfa/enroll/verify', {
      mfaSessionId,
      totpCode,
    });
  }

  /** Self-service MFA — check enrollment status (`GET /profile/mfa`). */
  selfServiceGetStatus(): Observable<{
    enrolled: boolean;
    createdAt?: string;
    lastUsedAt?: string;
  }> {
    return this.api.get<{ enrolled: boolean; createdAt?: string; lastUsedAt?: string }>(
      '/profile/mfa',
    );
  }

  /** Self-service MFA — initiate enrollment to get the QR & session id (`POST /profile/mfa/enroll`). */
  selfServiceEnrollInitiate(): Observable<{
    qrCodeUri: string;
    secret: string;
    enrollmentSessionId: string;
  }> {
    return this.api.post<{ qrCodeUri: string; secret: string; enrollmentSessionId: string }>(
      '/profile/mfa/enroll',
      {},
    );
  }

  /** Self-service MFA — verify OTP and complete enrollment (`POST /profile/mfa/enroll/verify`). */
  selfServiceEnrollVerify(enrollmentSessionId: string, totpCode: string): Observable<void> {
    return this.api
      .post<void>('/profile/mfa/enroll/verify', { enrollmentSessionId, totpCode })
      .pipe(map(() => undefined));
  }

  /** Self-service reset (un-enroll) MFA for the current user — requires password (`DELETE /profile/mfa`). */
  selfServiceResetMfa(userSub: string, password: string): Observable<void> {
    return this.api
      .delete<void>('/profile/mfa', { apiUrl: this.identityUrl, body: { password } })
      .pipe(map(() => undefined));
  }

  /**
   * Change password when it has expired (forced change flow). Uses a short-lived
   * `changePasswordToken` (10 min, scope `change_password_only`) as the Bearer
   * header. Backend returns a full accessToken on success so the user continues
   * seamlessly without re-login.
   */
  changePassword(
    changePasswordToken: string,
    newPassword: string,
    confirmPassword: string,
  ): Observable<{
    success: boolean;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
  }> {
    return this.api.post<{
      success: boolean;
      accessToken?: string;
      refreshToken?: string;
      expiresIn?: number;
    }>(
      '/auth/change-password',
      { newPassword, confirmPassword },
      { headers: { Authorization: `Bearer ${changePasswordToken}` } },
    );
  }

  /** Request a password-reset link via email or WhatsApp (`POST /auth/forgot-password`). */
  forgotPassword(
    identifier: string,
    mode: 'email' | 'whatsapp',
  ): Observable<IForgotPasswordResponse> {
    return this.api.post<IForgotPasswordResponse>('/auth/forgot-password', {
      identifier,
      method: mode,
    });
  }

  /** Validate a reset token before showing the reset form (`GET /auth/reset-password/validate`). */
  validateResetToken(token: string): Observable<IValidateResetTokenResponse> {
    return this.api.get<IValidateResetTokenResponse>(
      '/auth/reset-password/validate',
      new HttpParams().set('token', token),
    );
  }

  /** Submit a new password using the reset token (`POST /auth/reset-password`). */
  resetPassword(
    token: string,
    newPassword: string,
    confirmPassword: string,
  ): Observable<IResetPasswordResponse> {
    return this.api.post<IResetPasswordResponse>('/auth/reset-password', {
      token,
      newPassword,
      confirmPassword,
    });
  }
}
