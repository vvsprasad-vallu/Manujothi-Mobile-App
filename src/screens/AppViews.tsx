import React, { useEffect, useState } from 'react';
import { BackButton, Icon, StateSwitcher, StatusBar, TopHeader } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import type { RecoveryStep, SystemStateTab } from '../types';

/* 07 · Sign In */
export function SignInScreen() {
  const { state, updateProfile, goTo, showToast } = useApp();
  const [identifier, setIdentifier] = useState(state.profile.email);
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || password.length < 4) {
      setErr('Please enter your email or mobile number and password.');
      return;
    }
    setErr('');
    updateProfile({
      email: identifier.includes('@') ? identifier.trim() : state.profile.email,
      isSignedIn: true,
    });
    showToast('Signed in to Manujothi');
    goTo(state.profile.membership === 'premium' ? 'home-dashboard' : 'home', { replace: true });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <header className="px-page py-sm flex items-center justify-between shrink-0">
        <BackButton onClick={() => goTo('welcome')} />
        <span className="text-label-md text-primary font-semibold">Manujothi</span>
        <div className="w-10 shrink-0" />
      </header>

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">Welcome Back</h1>
            <p className="text-body-lg text-on-surface-variant">
              Sign in to continue reading across your authorized devices.
            </p>
          </div>

          <form className="flex flex-col gap-lg" onSubmit={handleSubmit} noValidate>
            {err && (
              <div
                role="alert"
                className="bg-error-container text-on-error-container rounded-md p-md flex items-start gap-sm"
              >
                <Icon name="error" className="text-[18px] shrink-0 mt-xs" />
                <span className="text-body-sm">{err}</span>
              </div>
            )}

            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">Email or mobile number</span>
              <input
                type="text"
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (err) setErr('');
                }}
                placeholder="Enter email or mobile number"
                className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <div className="flex flex-col gap-xs">
              <label htmlFor="signin-pw" className="text-label-md text-on-surface">
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="signin-pw"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (err) setErr('');
                  }}
                  placeholder="Enter your password"
                  className="w-full min-h-[52px] pl-lg pr-[52px] rounded-md bg-surface border border-outline text-body-lg text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="absolute right-md w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-on-surface"
                >
                  <Icon name={showPw ? 'visibility_off' : 'visibility'} className="text-[20px]" />
                </button>
              </div>
              <div className="flex justify-end pt-xs">
                <button
                  type="button"
                  onClick={() => goTo('forgot-password')}
                  className="text-label-md text-primary hover:underline underline-offset-4 min-h-[36px] py-xs"
                >
                  Forgot Password?
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              Sign In
            </button>
          </form>

          {/* QR Device Linking Entry Point */}
          <div className="pt-md border-t border-outline flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <span className="text-label-lg text-on-surface">
                Linking a Secondary Premium Device?
              </span>
              <p className="text-body-sm text-on-surface-variant">
                Scan the one-time QR code shown on your Primary device to authorize this device.
              </p>
            </div>
            <button
              type="button"
              onClick={() => goTo('scan-qr', { scanOrigin: 'sign-in' })}
              className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-surface text-primary border border-outline font-label hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <Icon name="qr_code_scanner" className="text-[20px]" />
              <span className="text-label-lg">Link Device with QR Code</span>
            </button>
          </div>
        </section>

        <footer className="pb-lg flex items-center justify-center gap-xs min-h-[44px]">
          <span className="text-body-sm text-on-surface-variant">New to Manujothi?</span>
          <button
            type="button"
            onClick={() => goTo('membership')}
            className="text-label-lg text-primary hover:underline underline-offset-4"
          >
            Create Account
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 27 · Forgot & Reset Password */
export function ForgotPasswordScreen() {
  const { state, recoveryStep, lastEnteredOtp, goTo, showToast } = useApp();
  const [step, setStep] = useState<RecoveryStep>(recoveryStep);
  const [contact, setContact] = useState(state.profile.email);
  const [code, setCode] = useState(recoveryStep === 'reset' ? lastEnteredOtp : '');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    setStep(recoveryStep);
    if (recoveryStep === 'reset' && lastEnteredOtp) {
      setCode((prev) => (prev ? prev : lastEnteredOtp));
    }
  }, [recoveryStep, lastEnteredOtp]);

  const handleSendCode = () => {
    if (!contact.trim()) {
      setErr('Please enter your registered email or mobile number.');
      return;
    }
    setErr('');
    showToast('Verification code sent');
    setStep('reset');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim().length < 4) {
      setErr('Please enter the verification code sent to your contact.');
      return;
    }
    if (newPass.length < 6) {
      setErr('Please choose a new password of at least 6 characters.');
      return;
    }
    if (newPass !== confirmPass) {
      setErr('New passwords do not match.');
      return;
    }
    setErr('');
    showToast('Password updated');
    setStep('done');
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Account Recovery" onBack={() => goTo('sign-in')} backLabel="Back to Sign In" />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<RecoveryStep>
            ariaLabel="Recovery step"
            value={step}
            onChange={(next) => {
              setErr('');
              setStep(next);
            }}
            options={[
              { value: 'request', label: '1. Request' },
              { value: 'reset', label: '2. Reset' },
              { value: 'done', label: '3. Done' },
            ]}
          />

          {err && (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-md p-md flex items-start gap-sm"
            >
              <Icon name="error" className="text-[18px] shrink-0 mt-xs" />
              <span className="text-body-sm">{err}</span>
            </div>
          )}

          {step === 'request' && (
            <div className="flex flex-col gap-lg">
              <div className="flex flex-col gap-xs">
                <h1 className="font-headline text-headline-md text-on-background">
                  Forgot Password
                </h1>
                <p className="text-body-sm text-on-surface-variant text-pretty">
                  Enter your registered email or mobile number to receive a one-time verification
                  code.
                </p>
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="rec-contact" className="text-label-md text-on-surface">
                  Email or Mobile Number
                </label>
                <input
                  id="rec-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (err) setErr('');
                  }}
                  className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="button"
                onClick={handleSendCode}
                className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Send Verification Code
              </button>
              <button
                type="button"
                onClick={() => goTo('otp', { otpFlow: 'recovery' })}
                className="text-label-md text-primary text-center hover:underline underline-offset-4"
              >
                Open full OTP verification view
              </button>
            </div>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} className="flex flex-col gap-md" noValidate>
              <div className="flex flex-col gap-xs">
                <h1 className="font-headline text-headline-md text-on-background">Reset Password</h1>
                <p className="text-body-sm text-on-surface-variant">
                  Enter the code sent to your contact and choose a new password.
                </p>
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="rec-otp" className="text-label-md text-on-surface">
                  Verification Code
                </label>
                <input
                  id="rec-otp"
                  type="text"
                  inputMode="numeric"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (err) setErr('');
                  }}
                  placeholder="Enter verification code"
                  className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="rec-pass" className="text-label-md text-on-surface">
                  New Password
                </label>
                <input
                  id="rec-pass"
                  type="password"
                  value={newPass}
                  onChange={(e) => {
                    setNewPass(e.target.value);
                    if (err) setErr('');
                  }}
                  placeholder="Create new password"
                  className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="rec-confirm" className="text-label-md text-on-surface">
                  Confirm New Password
                </label>
                <input
                  id="rec-confirm"
                  type="password"
                  value={confirmPass}
                  onChange={(e) => {
                    setConfirmPass(e.target.value);
                    if (err) setErr('');
                  }}
                  placeholder="Re-enter new password"
                  className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity mt-xs"
              >
                Update Password
              </button>
            </form>
          )}

          {step === 'done' && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <span className="w-12 h-12 rounded-full bg-success-container text-success flex items-center justify-center">
                <Icon name="check_circle" className="text-[26px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg text-on-surface">Password Updated</h1>
                <p className="text-body-sm text-on-surface-variant">
                  You can now sign in with your new password.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goTo('sign-in', { replace: true })}
                className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Return to Sign In
              </button>
            </div>
          )}

          {/* Proposed Concept Notice */}
          <div className="bg-surface-container-low border border-outline rounded-md p-md flex items-start gap-sm">
            <Icon name="info" className="text-on-surface-variant text-[18px] shrink-0 mt-xs" />
            <p className="text-label-sm text-on-surface-variant">
              Proposed recovery concept. Final login, reset, OTP length, delivery channel, and
              expiry rules are pending client approval.
            </p>
          </div>
        </section>
        <div className="pb-md" />
      </main>
    </div>
  );
}

/* 36 · System & Network States */
export function SystemStatesScreen() {
  const { goTo, goBack, showToast } = useApp();
  const [sysState, setSysState] = useState<SystemStateTab>('offline');

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />
        <TopHeader
          title="System States"
          onBack={() => goBack('home-dashboard')}
          backLabel="Back to Home"
        />

        <main className="flex-1 px-page py-md flex flex-col gap-lg pb-xl">
          <StateSwitcher<SystemStateTab>
            ariaLabel="System state"
            value={sysState}
            onChange={setSysState}
            options={[
              { value: 'offline', label: 'No Internet' },
              { value: 'api', label: 'API Error' },
              { value: 'session', label: 'Session Expired' },
            ]}
          />

          {sysState === 'offline' && (
            <section className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <span className="w-12 h-12 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center">
                <Icon name="wifi_off" className="text-[26px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg text-on-surface">You Are Offline</h1>
                <p className="text-body-sm text-on-surface-variant">
                  Downloaded books remain available. Reading progress and annotations will sync once
                  reconnected.
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('Still offline — local library ready')}
                className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Retry Connection
              </button>
            </section>
          )}

          {sysState === 'api' && (
            <section className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <span className="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center">
                <Icon name="cloud_off" className="text-[26px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg text-on-surface">Unable to Load Content</h1>
                <p className="text-body-sm text-on-surface-variant">
                  A temporary service error occurred. Your local reading data is safe.
                </p>
              </div>
              <button
                type="button"
                onClick={() => showToast('Retrying connection...')}
                className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Try Again
              </button>
            </section>
          )}

          {sysState === 'session' && (
            <section className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <span className="w-12 h-12 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center">
                <Icon name="lock_clock" className="text-[26px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg text-on-surface">Session Expired</h1>
                <p className="text-body-sm text-on-surface-variant">
                  For your security, please sign in again to continue synchronizing across your
                  devices.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goTo('sign-in', { replace: true })}
                className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Sign In Again
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
