import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';

import { IApiService } from '../api/api';
import { getAuthEndpointPath, I_AUTH_CONFIG } from './auth-config';
import { IAuthService, ILoginResponse } from './auth';
import { provideIAuth } from './provide-insight-auth';

const VALID_OVERRIDES = {
  api: { identity: 'https://app.example.com/api' },
  signinUrl: 'https://app.example.com/api/auth/login',
};

const LEGACY_KEY_PREFIX = 'iam.mock.login_lockout';

describe('IAuthService', () => {
  let api: jasmine.SpyObj<IApiService>;

  function createService(): IAuthService {
    TestBed.configureTestingModule({
      providers: [provideIAuth(VALID_OVERRIDES), { provide: IApiService, useValue: api }],
    });
    return TestBed.inject(IAuthService);
  }

  async function loginError(service: IAuthService, username: string): Promise<unknown> {
    try {
      await firstValueFrom(service.login(username, 'wrong-password'));
    } catch (err) {
      return err;
    }
    throw new Error('login() was expected to fail');
  }

  beforeEach(() => {
    sessionStorage.clear();
    api = jasmine.createSpyObj<IApiService>('IApiService', ['post', 'get', 'delete']);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  describe('login', () => {
    it('posts the credentials to the configured login endpoint', async () => {
      const response: ILoginResponse = { accessToken: 'token', expiresIn: 300 };
      api.post.and.returnValue(of(response));
      const service = createService();

      const result = await firstValueFrom(service.login('Alice', 'secret', 'captcha'));

      expect(result).toEqual(response);
      expect(api.post).toHaveBeenCalledOnceWith(
        getAuthEndpointPath(TestBed.inject(I_AUTH_CONFIG), 'login'),
        {
          username: 'Alice',
          password: 'secret',
          recaptchaToken: 'captcha',
          isChallengeResponse: false,
        },
      );
    });

    it('keeps calling the server after many failed logins (no browser-side lockout)', async () => {
      const unauthorized = { status: 401, message: 'Invalid username or password' };
      api.post.and.callFake(() => throwError(() => unauthorized));
      const service = createService();

      for (let attempt = 1; attempt <= 8; attempt++) {
        expect(await loginError(service, 'alice')).toBe(unauthorized);
      }

      expect(api.post).toHaveBeenCalledTimes(8);
      expect(Object.keys(sessionStorage).some((k) => k.startsWith(LEGACY_KEY_PREFIX))).toBeFalse();
    });

    it('passes a server 423 with retryAfter through unchanged', async () => {
      const locked = { status: 423, message: 'Account locked', retryAfter: 600 };
      api.post.and.returnValue(throwError(() => locked));
      const service = createService();

      expect(await loginError(service, 'alice')).toBe(locked);
    });

    it('does not block a username that has a leftover legacy lock', async () => {
      sessionStorage.setItem(
        `${LEGACY_KEY_PREFIX}_alice`,
        JSON.stringify({ attempts: 4, lockedUntil: Date.now() + 60_000, lastAttemptAt: Date.now() }),
      );
      api.post.and.returnValue(of({ accessToken: 'token' }));
      const service = createService();

      await firstValueFrom(service.login('alice', 'secret'));

      expect(api.post).toHaveBeenCalledTimes(1);
    });
  });

  describe('legacy lockout clean-up', () => {
    it('removes every leftover legacy lockout key when created and keeps other keys', () => {
      sessionStorage.setItem(`${LEGACY_KEY_PREFIX}_alice`, '{}');
      sessionStorage.setItem(`${LEGACY_KEY_PREFIX}_bob`, '{}');
      sessionStorage.setItem('other.key', 'keep');

      createService();

      expect(sessionStorage.getItem(`${LEGACY_KEY_PREFIX}_alice`)).toBeNull();
      expect(sessionStorage.getItem(`${LEGACY_KEY_PREFIX}_bob`)).toBeNull();
      expect(sessionStorage.getItem('other.key')).toBe('keep');
    });

    it('does not throw when sessionStorage is not usable', () => {
      spyOn(Storage.prototype, 'key').and.throwError('SecurityError');

      expect(() => createService()).not.toThrow();
    });
  });
});
