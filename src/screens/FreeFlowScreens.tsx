import React, { useEffect, useState } from 'react';
import { Icon, StateSwitcher, StatusBar, TopHeader } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import type { OtpRecoveryTab, OtpState } from '../types';

/* 2.1 · Basic Registration (Free) */
export function FreeRegistrationScreen() {
  const { state, updateProfile, goTo } = useApp();
  const [email, setEmail] = useState(state.profile.email);
  const [countryCode, setCountryCode] = useState(state.profile.countryCode);
  const [mobile, setMobile] = useState(state.profile.mobile);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [emailErr, setEmailErr] = useState(false);
  const [mobileErr, setMobileErr] = useState(false);
  const [passwordErr, setPasswordErr] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const digitsOnly = mobile.replace(/\D/g, '');
    const isMobileValid = digitsOnly.length >= 7 && digitsOnly.length <= 15;
    const isPasswordValid =
      password.length >= 8 && /[A-Za-z]/.test(password) && /\d/.test(password);

    setEmailErr(!isEmailValid);
    setMobileErr(!isMobileValid);
    setPasswordErr(!isPasswordValid);

    if (!isEmailValid || !isMobileValid || !isPasswordValid) return;

    updateProfile({
      email: email.trim(),
      countryCode,
      mobile: mobile.trim(),
    });
    goTo('otp', { otpFlow: 'free' });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Free Account" onBack={() => goTo('membership')} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">
              Create Free Account
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              No government ID or payment details are required for Free membership.
            </p>
          </div>

          <form className="flex flex-col gap-lg" onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailErr) setEmailErr(false);
                }}
                placeholder="you@example.in"
                autoComplete="email"
                className={`w-full min-h-[52px] px-lg rounded-md bg-surface border text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary ${
                  emailErr ? 'border-error' : 'border-outline'
                }`}
              />
              {emailErr && (
                <span role="alert" className="text-label-sm text-error">
                  Please enter a valid email address.
                </span>
              )}
            </label>

            {/* Mobile with country code */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="reg-mobile" className="text-label-md text-on-surface">
                Mobile number
              </label>
              <div className="flex items-center gap-sm">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="min-h-[52px] px-md rounded-md bg-surface border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="+91">+91 (IN)</option>
                  <option value="+1">+1 (US)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+65">+65 (SG)</option>
                </select>
                <input
                  id="reg-mobile"
                  type="tel"
                  inputMode="numeric"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (mobileErr) setMobileErr(false);
                  }}
                  placeholder="98401 72310"
                  autoComplete="tel-national"
                  className={`flex-1 min-w-0 min-h-[52px] px-lg rounded-md bg-surface border text-body-lg text-on-surface tabular-nums placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary ${
                    mobileErr ? 'border-error' : 'border-outline'
                  }`}
                />
              </div>
              {mobileErr && (
                <span role="alert" className="text-label-sm text-error">
                  Enter a valid mobile number to receive your verification code.
                </span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-xs">
              <label htmlFor="reg-pw" className="text-label-md text-on-surface">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="reg-pw"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordErr) setPasswordErr(false);
                  }}
                  placeholder="Create a strong password"
                  autoComplete="new-password"
                  className={`w-full min-h-[52px] pl-lg pr-[52px] rounded-md bg-surface border text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary ${
                    passwordErr ? 'border-error' : 'border-outline'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-md w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface"
                >
                  <Icon
                    name={showPassword ? 'visibility_off' : 'visibility'}
                    className="text-[20px]"
                  />
                </button>
              </div>
              <span className={`text-label-sm ${passwordErr ? 'text-error' : 'text-on-surface-variant'}`}>
                Use at least 8 characters with letters and numbers.
              </span>
            </div>

            {/* Privacy Note */}
            <div className="bg-surface-container-low border border-outline rounded-lg p-md flex items-start gap-sm">
              <Icon name="shield" className="text-primary text-[18px] shrink-0 mt-xs" />
              <p className="text-label-md text-on-surface-variant">
                By registering, you agree to Manujothi&apos;s Privacy Policy. Your reading progress
                syncs securely across your signed-in devices.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
            >
              <span className="text-label-lg">Register</span>
            </button>
          </form>
        </section>

        <footer className="pb-lg flex items-center justify-center gap-xs">
          <span className="text-body-sm text-on-surface-variant">Already registered?</span>
          <button
            type="button"
            onClick={() => goTo('sign-in')}
            className="text-label-lg text-primary hover:underline underline-offset-4"
          >
            Sign In
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 2.2 · OTP Verification (+ Error / Timeout) */
export function OtpVerificationScreen() {
  const { state, otpFlow, updateProfile, goTo, setLastEnteredOtp, showToast } = useApp();
  const [otpState, setOtpState] = useState<OtpState>('default');
  const [code, setCode] = useState('');

  const formattedPhone = `${state.profile.countryCode} ${state.profile.mobile}`;

  const handleResend = () => {
    setOtpState('default');
    setCode('');
    showToast(`New code sent to ${formattedPhone}`);
  };

  const handleVerify = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = code.trim();
    if (cleaned) setLastEnteredOtp(cleaned);

    if (otpState === 'error' || otpState === 'timeout') {
      goTo('otp-recovery', {
        otpRecoveryTab: otpState === 'timeout' ? 'expired' : 'invalid',
      });
      return;
    }

    if (cleaned === '000000') {
      setOtpState('error');
      return;
    }

    if (otpFlow === 'premium') {
      goTo('payment');
      return;
    }

    if (otpFlow === 'recovery') {
      showToast('Identity verified — set a new password');
      goTo('forgot-password', { recoveryStep: 'reset' });
      return;
    }

    updateProfile({ membership: 'free', isSignedIn: true });
    goTo('registration-success');
  };

  const backTarget =
    otpFlow === 'premium'
      ? 'surepass'
      : otpFlow === 'recovery'
        ? 'forgot-password'
        : 'free-registration';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Verification"
        onBack={() =>
          goTo(backTarget, backTarget === 'surepass' ? { surepassInitial: 'success' } : undefined)
        }
      />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <form onSubmit={handleVerify} className="flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">
              Verify Your Contact
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Enter the one-time verification code sent to{' '}
              <span className="text-on-surface font-medium tabular-nums">{formattedPhone}</span>.
            </p>
            <button
              type="button"
              onClick={() =>
                goTo(
                  otpFlow === 'premium'
                    ? 'review-details'
                    : otpFlow === 'recovery'
                      ? 'forgot-password'
                      : 'free-registration'
                )
              }
              className="text-label-lg text-primary hover:underline underline-offset-4 w-fit"
            >
              Edit Details
            </button>
          </div>

          <StateSwitcher<OtpState>
            ariaLabel="OTP state preview"
            value={otpState}
            onChange={setOtpState}
            options={[
              { value: 'default', label: 'Default' },
              { value: 'error', label: 'Incorrect OTP' },
              { value: 'timeout', label: 'Expired' },
            ]}
          />

          <div className="flex flex-col gap-sm">
            <label htmlFor="otp-input" className="text-label-md text-on-surface">
              Verification code
            </label>
            <input
              id="otp-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={8}
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/[^\d]/g, ''));
                if (otpState === 'error') setOtpState('default');
              }}
              placeholder="Enter verification code"
              className={`w-full min-h-[56px] px-lg rounded-md bg-surface border text-title-md text-center tabular-nums text-on-surface placeholder:text-body-lg placeholder:font-normal placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary ${
                otpState === 'error' ? 'border-error' : 'border-outline'
              }`}
            />

            {otpState === 'error' && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container rounded-md p-md flex items-start gap-sm"
              >
                <Icon name="error" className="text-[18px] shrink-0 mt-xs" />
                <span className="text-body-sm">
                  The code you entered does not match. Please check the message and try again.
                </span>
              </div>
            )}

            {otpState === 'timeout' && (
              <div
                role="alert"
                className="bg-accent-container text-on-accent-container rounded-md p-md flex items-start gap-sm"
              >
                <Icon name="schedule" className="text-[18px] shrink-0 mt-xs" />
                <span className="text-body-sm">
                  This verification code has expired. Request a new code below to continue.
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-body-sm text-on-surface-variant">
              Didn&apos;t receive the code?
            </span>
            <button
              type="button"
              onClick={handleResend}
              className="text-label-lg text-primary hover:underline underline-offset-4"
            >
              Resend OTP
            </button>
          </div>
        </form>

        <footer className="flex flex-col gap-md pb-lg">
          <button
            type="button"
            onClick={() => handleVerify()}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Verify</span>
          </button>
          <p className="text-label-sm text-center text-on-surface-variant">
            Free registration continues to Home. Premium registration continues to Payment.
          </p>
        </footer>
      </main>
    </div>
  );
}

/* 2.2b · OTP Invalid / Expired & Resend */
export function OtpRecoveryScreen() {
  const { otpRecoveryTab, otpFlow, lastEnteredOtp, goTo, showToast } = useApp();
  const [tab, setTab] = useState<OtpRecoveryTab>(otpRecoveryTab);
  const [retryCode, setRetryCode] = useState(lastEnteredOtp || '481920');

  useEffect(() => {
    setTab(otpRecoveryTab);
  }, [otpRecoveryTab]);

  const handleResendAndRetry = () => {
    showToast('Fresh verification code requested');
    goTo('otp', { otpFlow });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="OTP Recovery"
        backLabel="Back to OTP"
        onBack={() => goTo('otp', { otpFlow })}
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<OtpRecoveryTab>
            ariaLabel="OTP recovery state"
            value={tab}
            onChange={setTab}
            options={[
              { value: 'invalid', label: 'Invalid OTP' },
              { value: 'expired', label: 'OTP Expired' },
            ]}
          />

          {tab === 'invalid' ? (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="error" className="text-[22px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-md">Incorrect Verification Code</h1>
                <p className="text-body-sm">
                  The code entered does not match. Check your SMS/email and try again.
                </p>
              </div>
            </div>
          ) : (
            <div
              role="alert"
              className="bg-accent-container text-on-accent-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="schedule" className="text-[22px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-md">Verification Code Expired</h1>
                <p className="text-body-sm">
                  This one-time code has timed out. Request a new code to continue verification.
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-xs">
            <label htmlFor="retry-otp" className="text-label-md text-on-surface">
              Verification Code
            </label>
            <input
              id="retry-otp"
              type="text"
              inputMode="numeric"
              value={retryCode}
              onChange={(e) => setRetryCode(e.target.value.replace(/[^\d]/g, ''))}
              className={`w-full min-h-[52px] px-lg rounded-md bg-surface border-2 text-title-md text-center tabular-nums text-on-surface focus:ring-0 ${
                tab === 'invalid' ? 'border-error' : 'border-accent'
              }`}
            />
          </div>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={handleResendAndRetry}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Resend OTP &amp; Retry
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 2.3 · Registration Success */
export function RegistrationSuccessScreen() {
  const { goTo, updateProfile } = useApp();

  const handleStart = () => {
    updateProfile({ membership: 'free', isSignedIn: true });
    goTo('home', { replace: true });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <main className="flex-1 px-page py-xl flex flex-col justify-between gap-xl">
        <section className="flex-1 flex flex-col items-center justify-center text-center gap-lg">
          <div className="w-16 h-16 rounded-full bg-success-container text-success flex items-center justify-center">
            <Icon name="check_circle" filled className="text-[34px]" />
          </div>

          <div className="flex flex-col gap-xs max-w-[320px]">
            <h1 className="font-headline text-headline-md text-on-background">
              Welcome to Manujothi
            </h1>
            <p className="text-body-sm text-on-surface-variant text-pretty">
              Your Free account is verified and ready. Start reading across your preferred
              languages.
            </p>
          </div>

          <article className="w-full bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm text-left">
            <div className="flex items-center justify-between gap-sm">
              <span className="text-title-md text-on-surface">Free Membership</span>
              <span className="px-sm py-xs rounded-full bg-primary-container text-primary text-label-sm">
                Active
              </span>
            </div>
            <ul className="flex flex-col gap-xs text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-sm">
                <Icon name="check" className="text-success text-[18px] shrink-0" />
                <span>Access to all free books and editions</span>
              </li>
              <li className="flex items-center gap-sm">
                <Icon name="check" className="text-success text-[18px] shrink-0" />
                <span>Unlimited authenticated devices</span>
              </li>
              <li className="flex items-center gap-sm">
                <Icon name="info" className="text-on-surface-variant text-[18px] shrink-0" />
                <span>Upgrade anytime in Profile for Linked Devices Management</span>
              </li>
            </ul>
          </article>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Start Reading
          </button>
        </footer>
      </main>
    </div>
  );
}
