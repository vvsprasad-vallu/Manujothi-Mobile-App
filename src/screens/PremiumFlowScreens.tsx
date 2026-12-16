import React, { useEffect, useRef, useState } from 'react';
import {
  Icon,
  ResilientImage,
  StateSwitcher,
  StatusBar,
  TopHeader,
} from '../components/Chrome';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/catalog';
import type {
  BillingCycle,
  IdUploadState,
  PaymentIssueState,
  PaymentMethod,
  PaymentState,
  ReviewState,
  SurepassState,
} from '../types';

/* 3.1 · Monthly / Annual Plan */
export function PremiumPlanScreen() {
  const { state, setBillingCycle, planEntry, goTo } = useApp();
  const plan = state.billingCycle;
  const isAnnual = plan === 'annual';

  const selectPlan = (next: BillingCycle) => setBillingCycle(next);

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Premium Plan" onBack={() => goTo(planEntry)} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background text-balance">
              Select a Billing Cycle
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Next, you will complete government ID verification before activating your Premium
              plan.
            </p>
          </div>

          <div className="flex flex-col gap-md" role="radiogroup" aria-label="Premium billing plans">
            {/* Annual Plan */}
            <button
              type="button"
              role="radio"
              aria-checked={isAnnual}
              onClick={() => selectPlan('annual')}
              className={`w-full bg-surface rounded-lg p-lg flex flex-col gap-md text-left transition-colors duration-state-change ${
                isAnnual ? 'border-2 border-primary' : 'border border-outline hover:border-primary/40'
              }`}
            >
              <div className="flex items-start justify-between gap-md w-full">
                <div className="flex flex-col gap-xs">
                  <div className="flex items-center gap-sm flex-wrap">
                    <span className="text-title-md text-on-surface">Annual Plan</span>
                    <span className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container text-label-sm whitespace-nowrap">
                      Save ₹550
                    </span>
                  </div>
                  <span className="text-body-sm text-on-surface-variant">
                    Annual recurring auto-pay
                  </span>
                </div>
                <Icon
                  name={isAnnual ? 'check_circle' : 'radio_button_unchecked'}
                  filled={isAnnual}
                  className={`text-[24px] shrink-0 ${
                    isAnnual ? 'text-primary' : 'text-outline-variant'
                  }`}
                />
              </div>
              <div className="flex items-center justify-between gap-sm w-full pt-sm border-t border-outline">
                <span className="text-headline-lg text-on-surface tabular-nums shrink-0">
                  ₹1,250<span className="text-body-sm text-on-surface-variant"> / year</span>
                </span>
                <span className="text-label-sm text-success text-right">Save vs 12 monthly</span>
              </div>
            </button>

            {/* Monthly Plan */}
            <button
              type="button"
              role="radio"
              aria-checked={!isAnnual}
              onClick={() => selectPlan('monthly')}
              className={`w-full bg-surface rounded-lg p-lg flex flex-col gap-md text-left transition-colors duration-state-change ${
                !isAnnual
                  ? 'border-2 border-primary'
                  : 'border border-outline hover:border-primary/40'
              }`}
            >
              <div className="flex items-start justify-between gap-md w-full">
                <div className="flex flex-col gap-xs">
                  <span className="text-title-md text-on-surface">Monthly Plan</span>
                  <span className="text-body-sm text-on-surface-variant">
                    Monthly recurring auto-pay
                  </span>
                </div>
                <Icon
                  name={!isAnnual ? 'check_circle' : 'radio_button_unchecked'}
                  filled={!isAnnual}
                  className={`text-[24px] shrink-0 ${
                    !isAnnual ? 'text-primary' : 'text-outline-variant'
                  }`}
                />
              </div>
              <div className="flex items-baseline justify-between gap-sm w-full pt-sm border-t border-outline">
                <span className="text-headline-lg text-on-surface tabular-nums shrink-0">
                  ₹150<span className="text-body-sm text-on-surface-variant"> / month</span>
                </span>
                <span className="text-label-sm text-on-surface-variant text-right">
                  Billed every 30 days
                </span>
              </div>
            </button>
          </div>

          <div className="bg-surface-container-low border border-outline rounded-lg p-lg flex items-start gap-md">
            <Icon name="autorenew" className="text-on-surface-variant text-[20px] shrink-0 mt-xs" />
            <p className="text-body-sm text-on-surface-variant">
              Your subscription renews automatically at the selected rate (
              <span className="text-on-surface font-medium tabular-nums">
                {isAnnual ? '₹1,250 per year' : '₹150 per month'}
              </span>
              ) until cancelled. No payment is charged until your identity verification is
              complete.
            </p>
          </div>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={() => goTo('id-upload', { premiumEntry: 'premium-plan' })}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Continue</span>
          </button>
        </footer>
      </main>
    </div>
  );
}

const SAMPLE_ID_LABELS = [
  'Sample Aadhaar (Masked) captured',
  'Sample Passport (Masked) captured',
  'Sample ID (Masked) captured',
] as const;

/* 3.2 · ID Upload, Preview & OCR */
export function IdUploadScreen() {
  const { uploadedIdUrl, uploadedIdLabel, setUploadedId, premiumEntry, goTo, showToast } =
    useApp();
  const [idState, setIdState] = useState<IdUploadState>('preview');
  const sampleIdxRef = useRef(0);
  const ocrTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (ocrTimerRef.current !== null) window.clearTimeout(ocrTimerRef.current);
    };
  }, []);

  const handleSimulateCapture = () => {
    const nextLabel = SAMPLE_ID_LABELS[sampleIdxRef.current % SAMPLE_ID_LABELS.length];
    sampleIdxRef.current += 1;
    setIdState('ocr');
    if (ocrTimerRef.current !== null) window.clearTimeout(ocrTimerRef.current);
    ocrTimerRef.current = window.setTimeout(() => {
      setUploadedId(ASSETS.sampleId, nextLabel);
      setIdState('preview');
      showToast('Sample document details extracted');
    }, 1100);
  };

  const handleContinue = () => {
    if (idState === 'error') {
      goTo('ocr-failure');
      return;
    }
    goTo('review-details');
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Identity Verification" onBack={() => goTo(premiumEntry)} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">
              Upload Government ID
            </h1>
            <p className="text-body-sm text-on-surface-variant text-pretty">
              Indian residents may upload{' '}
              <span className="text-on-surface font-medium">Aadhaar</span>. International readers
              may upload an eligible government-issued photo ID.
            </p>
          </div>

          <StateSwitcher<IdUploadState>
            ariaLabel="ID upload state"
            value={idState}
            onChange={(next) => {
              if (ocrTimerRef.current !== null) window.clearTimeout(ocrTimerRef.current);
              setIdState(next);
            }}
            options={[
              { value: 'preview', label: 'Preview' },
              { value: 'ocr', label: 'OCR Processing' },
              { value: 'error', label: 'Unreadable' },
            ]}
          />

          {/* Preview State */}
          {idState === 'preview' && (
            <div className="bg-surface border border-outline rounded-lg p-md flex flex-col gap-md">
              <div className="w-full aspect-[3/2] rounded-md overflow-hidden border border-outline bg-surface-container-low">
                <ResilientImage
                  key={uploadedIdUrl}
                  src={uploadedIdUrl}
                  alt="Fictional sample identity document preview"
                  className="w-full h-full object-cover"
                  fallbackTitle="Sample ID Preview"
                  fallbackIcon="badge"
                />
              </div>
              <div className="flex items-center justify-between gap-sm">
                <div className="flex items-center gap-xs text-success min-w-0">
                  <Icon name="check_circle" className="text-[18px] shrink-0" />
                  <span className="text-label-md truncate">{uploadedIdLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={handleSimulateCapture}
                  className="text-label-lg text-primary hover:underline underline-offset-4 shrink-0 whitespace-nowrap"
                >
                  Replace Document
                </button>
              </div>
            </div>
          )}

          {/* OCR Processing State */}
          {idState === 'ocr' && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <Icon name="progress_activity" className="text-primary text-[32px] animate-spin" />
              <div className="flex flex-col gap-xs">
                <span className="text-title-md text-on-surface">Reading Document Details</span>
                <span className="text-body-sm text-on-surface-variant">
                  Extracting name and masked ID information securely...
                </span>
              </div>
            </div>
          )}

          {/* Unreadable Recovery State */}
          {idState === 'error' && (
            <div className="bg-error-container border border-error/30 rounded-lg p-lg flex flex-col gap-md">
              <div className="flex items-start gap-sm text-on-error-container">
                <Icon name="warning" className="text-[20px] shrink-0 mt-xs" />
                <div className="flex flex-col gap-xs">
                  <span className="text-label-lg">Document Could Not Be Read</span>
                  <span className="text-body-sm">
                    Ensure all four corners are visible, avoid glare, and place the ID on a flat
                    surface.
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIdState('preview')}
                className="min-h-[44px] px-lg rounded-md bg-surface text-on-surface border border-outline text-label-lg w-fit hover:bg-surface-container-low transition-colors"
              >
                Retake or Upload Again
              </button>
            </div>
          )}

          {/* Capture / Upload Actions */}
          <div className="grid grid-cols-2 gap-md">
            <button
              type="button"
              onClick={handleSimulateCapture}
              className="min-h-[52px] px-md rounded-md bg-surface border border-outline text-on-surface flex items-center justify-center gap-sm hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <Icon name="photo_camera" className="text-[20px] text-primary" />
              <span className="text-label-lg whitespace-nowrap">Take Photo</span>
            </button>
            <button
              type="button"
              onClick={handleSimulateCapture}
              className="min-h-[52px] px-md rounded-md bg-surface border border-outline text-on-surface flex items-center justify-center gap-sm hover:bg-surface-container-low transition-colors duration-state-change"
            >
              <Icon name="photo_library" className="text-[20px] text-primary" />
              <span className="text-label-lg whitespace-nowrap">Gallery</span>
            </button>
          </div>

          <div className="bg-surface-container-low border border-outline rounded-lg p-md flex items-start gap-sm">
            <Icon name="lock" className="text-primary text-[18px] shrink-0 mt-xs" />
            <p className="text-label-md text-on-surface-variant">
              Simulated demo preview using a placeholder ID card. No real identity documents are
              uploaded or stored.
            </p>
          </div>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Continue</span>
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 37 · OCR Failure & Retry */
export function OcrFailureScreen() {
  const { goTo } = useApp();

  const tips = [
    { icon: 'crop_free', text: 'Keep all four corners of the ID inside the frame' },
    { icon: 'wb_sunny', text: 'Place the document on a flat surface in even light' },
    { icon: 'photo_camera', text: 'Avoid flash reflections over printed text' },
  ];

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="OCR Recovery"
        backLabel="Back to ID Upload"
        onBack={() => goTo('id-upload')}
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <div
            role="alert"
            className="bg-error-container text-on-error-container rounded-lg p-lg flex items-start gap-md"
          >
            <Icon name="document_scanner" className="text-[24px] shrink-0" />
            <div className="flex flex-col gap-xs">
              <h1 className="text-title-lg">Document Could Not Be Read</h1>
              <p className="text-body-sm">
                Glare or blur prevented our OCR engine from extracting your name and masked ID
                number.
              </p>
            </div>
          </div>

          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm">
            <h2 className="text-title-md text-on-surface">Tips for Clear Capture</h2>
            <ul className="flex flex-col gap-sm text-body-sm text-on-surface-variant">
              {tips.map((tip) => (
                <li key={tip.text} className="flex items-center gap-sm">
                  <Icon name={tip.icon} className="text-primary text-[18px] shrink-0" />
                  <span>{tip.text}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => goTo('id-upload')}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            <Icon name="photo_camera" className="text-[20px]" />
            <span>Retake or Upload Again</span>
          </button>
          <button
            type="button"
            onClick={() => goTo('review-details')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface text-on-surface border border-outline font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Enter Details Manually
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 3.3 · Review Extracted Details */
export function ReviewDetailsScreen() {
  const { state, updateProfile, goTo } = useApp();
  const [verifyState, setVerifyState] = useState<ReviewState>('ready');
  const [fullName, setFullName] = useState(state.profile.fullName);
  const [idType, setIdType] = useState(state.profile.idType);
  const [maskedId, setMaskedId] = useState(state.profile.maskedId);
  const [dob, setDob] = useState(state.profile.dob);
  const [email, setEmail] = useState(state.profile.email);
  const [phone, setPhone] = useState(`${state.profile.countryCode} ${state.profile.mobile}`);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.trim();
    const match = cleanedPhone.match(/^(\+\d{1,3})\s*(.*)$/);
    updateProfile({
      fullName: fullName.trim() || state.profile.fullName,
      idType: idType.trim() || 'Aadhaar',
      maskedId: maskedId.trim() || state.profile.maskedId,
      dob: dob.trim() || state.profile.dob,
      email: email.trim() || state.profile.email,
      countryCode: match ? match[1] : state.profile.countryCode,
      mobile: match ? match[2] : cleanedPhone || state.profile.mobile,
    });

    if (verifyState === 'mismatch') {
      goTo('surepass', { surepassInitial: 'failed', surepassAutoRun: false });
    } else {
      goTo('surepass', { surepassInitial: 'processing', surepassAutoRun: true });
    }
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Review Details" onBack={() => goTo('id-upload')} />

      <main className="flex-1 px-page py-lg flex flex-col gap-lg">
        <div className="flex flex-col gap-sm">
          <h1 className="font-headline text-headline-md text-on-background">
            Review &amp; Verify Details
          </h1>
          <p className="text-body-sm text-on-surface-variant">
            Confirm the details extracted from your ID and complete your account information.
          </p>
        </div>

        <StateSwitcher<ReviewState>
          ariaLabel="Review state preview"
          value={verifyState}
          onChange={setVerifyState}
          options={[
            { value: 'ready', label: 'Editable' },
            { value: 'processing', label: 'Verifying' },
            { value: 'mismatch', label: 'Mismatch' },
          ]}
        />

        {verifyState === 'processing' && (
          <div className="bg-primary-container text-on-primary-container rounded-lg p-md flex items-center gap-md">
            <Icon name="progress_activity" className="text-[22px] animate-spin shrink-0" />
            <div className="flex flex-col">
              <span className="text-label-lg">Verifying with Surepass</span>
              <span className="text-body-sm">Checking your identity details securely...</span>
            </div>
          </div>
        )}

        {verifyState === 'mismatch' && (
          <div
            role="alert"
            className="bg-error-container text-on-error-container rounded-lg p-md flex items-start gap-sm"
          >
            <Icon name="error" className="text-[20px] shrink-0 mt-xs" />
            <div className="flex flex-col gap-xs">
              <span className="text-label-lg">Verification Mismatch</span>
              <span className="text-body-sm">
                Your extracted details are preserved below. Please correct any typo and retry
                without re-uploading your document.
              </span>
            </div>
          </div>
        )}

        <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-xs">
            <span className="text-label-md text-on-surface">Full name (from ID)</span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          <div className="grid grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">ID Type</span>
              <select
                value={idType}
                onChange={(e) => setIdType(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-surface-container-low border border-outline text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="Aadhaar">Aadhaar</option>
                <option value="Passport">Passport</option>
                <option value="National ID">National ID</option>
              </select>
            </label>
            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">Masked ID Number</span>
              <input
                type="text"
                value={maskedId}
                onChange={(e) => setMaskedId(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-md text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <label className="flex flex-col gap-xs">
            <span className="text-label-md text-on-surface">Date of birth</span>
            <input
              type="text"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </label>

          <div className="pt-sm border-t border-outline flex flex-col gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">Email address</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-xs">
              <span className="text-label-md text-on-surface">Mobile number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-surface border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <div className="pt-md pb-lg">
            <button
              type="submit"
              className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
            >
              <span className="text-label-lg">Verify Details</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

/* 3.4 · Surepass Verification (+ Failure) */
export function SurepassVerificationScreen() {
  const { state, updateProfile, surepassInitial, surepassAutoRun, goTo } = useApp();
  const [verifyState, setVerifyState] = useState<SurepassState>(surepassInitial);
  const [name, setName] = useState(state.profile.fullName);
  const [dob, setDob] = useState(state.profile.dob);
  const [maskedId, setMaskedId] = useState(state.profile.maskedId);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setVerifyState(surepassInitial);
    if (surepassInitial === 'processing' && surepassAutoRun) {
      timerRef.current = window.setTimeout(() => {
        updateProfile({ isVerified: true });
        setVerifyState('success');
      }, 1500);
    }
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, [surepassInitial, surepassAutoRun, updateProfile]);

  const switchTab = (next: SurepassState) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (next === 'success') updateProfile({ isVerified: true });
    setVerifyState(next);
  };

  const handleRetry = () => {
    updateProfile({
      fullName: name.trim() || state.profile.fullName,
      dob: dob.trim() || state.profile.dob,
      maskedId: maskedId.trim() || state.profile.maskedId,
    });
    setVerifyState('processing');
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      updateProfile({ isVerified: true });
      setVerifyState('success');
    }, 1400);
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Identity Verification" onBack={() => goTo('review-details')} />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg pb-xl">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<SurepassState>
            ariaLabel="Verification state"
            value={verifyState}
            onChange={switchTab}
            options={[
              { value: 'processing', label: 'Processing' },
              { value: 'failed', label: 'Failed' },
              { value: 'success', label: 'Verified' },
            ]}
          />

          {verifyState === 'processing' && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <Icon name="progress_activity" className="text-primary text-[34px] animate-spin" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg text-on-surface">Verifying via Surepass</h1>
                <p className="text-body-sm text-on-surface-variant">
                  Validating your extracted details securely. This takes a few seconds.
                </p>
              </div>
            </div>
          )}

          {verifyState === 'failed' && (
            <div className="flex flex-col gap-md">
              <div
                role="alert"
                className="bg-error-container text-on-error-container rounded-lg p-md flex items-start gap-sm"
              >
                <Icon name="error" className="text-[20px] shrink-0 mt-xs" />
                <div className="flex flex-col gap-xs">
                  <span className="text-title-md">Verification Could Not Be Completed</span>
                  <span className="text-body-sm">
                    Your extracted details are preserved below. Correct any field and retry without
                    re-uploading your ID.
                  </span>
                </div>
              </div>

              <div className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="ver-name" className="text-label-md text-on-surface">
                    Full Name
                  </label>
                  <input
                    id="ver-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="ver-dob" className="text-label-md text-on-surface">
                    Date of Birth
                  </label>
                  <input
                    id="ver-dob"
                    type="text"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="ver-id" className="text-label-md text-on-surface">
                    Masked ID Number
                  </label>
                  <input
                    id="ver-id"
                    type="text"
                    value={maskedId}
                    onChange={(e) => setMaskedId(e.target.value)}
                    className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  Retry Verification
                </button>
                <button
                  type="button"
                  onClick={() => goTo('kyc-failed')}
                  className="w-full min-h-[40px] text-label-md text-primary hover:underline underline-offset-4"
                >
                  Open full KYC Recovery view
                </button>
              </div>
            </div>
          )}

          {verifyState === 'success' && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <span className="w-12 h-12 rounded-full bg-success-container text-success flex items-center justify-center">
                <Icon name="verified_user" filled className="text-[28px]" />
              </span>
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Identity Verified
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                  Your Surepass check succeeded. Proceed to OTP and payment to activate Premium.
                </p>
              </div>
              <button
                type="button"
                onClick={() => goTo('otp', { otpFlow: 'premium' })}
                className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                Continue to OTP Verification
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

/* 38 · KYC Verification Failed & Retry */
export function KycFailedScreen() {
  const { state, updateProfile, goTo } = useApp();
  const [name, setName] = useState(state.profile.fullName);
  const [dob, setDob] = useState(state.profile.dob);
  const [maskedId, setMaskedId] = useState(state.profile.maskedId);

  const handleRetry = () => {
    updateProfile({
      fullName: name.trim() || state.profile.fullName,
      dob: dob.trim() || state.profile.dob,
      maskedId: maskedId.trim() || state.profile.maskedId,
    });
    goTo('surepass', { surepassInitial: 'processing', surepassAutoRun: true });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="KYC Recovery"
        backLabel="Back to Verification"
        onBack={() => goTo('surepass', { surepassInitial: 'failed' })}
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-md">
          <div
            role="alert"
            className="bg-error-container text-on-error-container rounded-lg p-md flex items-start gap-sm"
          >
            <Icon name="error" className="text-[20px] shrink-0 mt-xs" />
            <div className="flex flex-col gap-xs">
              <h1 className="text-title-md">Surepass Verification Failed</h1>
              <p className="text-body-sm">
                Your extracted details are preserved. Correct any typo below and retry without
                re-uploading your document.
              </p>
            </div>
          </div>

          <div className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <div className="flex flex-col gap-xs">
              <label htmlFor="kyc-name" className="text-label-md text-on-surface">
                Full Name
              </label>
              <input
                id="kyc-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="kyc-dob" className="text-label-md text-on-surface">
                Date of Birth
              </label>
              <input
                id="kyc-dob"
                type="text"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="kyc-id" className="text-label-md text-on-surface">
                Masked ID Number
              </label>
              <input
                id="kyc-id"
                type="text"
                value={maskedId}
                onChange={(e) => setMaskedId(e.target.value)}
                className="w-full min-h-[52px] px-lg rounded-md bg-background border border-outline text-body-lg text-on-surface tabular-nums focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Retry Verification
          </button>
          <button
            type="button"
            onClick={() => goTo('id-upload')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Replace Document Instead
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 3.5 · Payment Checkout (+ Failure) */
const PAYMENT_OPTIONS: { value: PaymentMethod; display: string }[] = [
  { value: 'UPI AutoPay (Razorpay)', display: 'UPI AutoPay (GPay, PhonePe, Paytm)' },
  { value: 'Credit / Debit Card', display: 'Credit or Debit Card' },
  { value: 'NetBanking', display: 'NetBanking' },
];

export function PaymentCheckoutScreen() {
  const {
    state,
    setPaymentMethod,
    setAutoRenewCancelled,
    updateProfile,
    openPaymentSheet,
    clearOpenPaymentSheet,
    goTo,
  } = useApp();
  const [payState, setPayState] = useState<PaymentState>('ready');
  const [sheetOpen, setSheetOpen] = useState(false);
  const payTimerRef = useRef<number | null>(null);

  const isAnnual = state.billingCycle === 'annual';
  const amount = isAnnual ? '₹1,250' : '₹150';
  const planTitle = isAnnual ? 'Premium Annual Plan' : 'Premium Monthly Plan';
  const planSub = isAnnual ? 'Annual recurring auto-pay' : 'Monthly recurring auto-pay';

  useEffect(() => {
    if (openPaymentSheet) {
      setSheetOpen(true);
      clearOpenPaymentSheet();
    }
  }, [openPaymentSheet, clearOpenPaymentSheet]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      if (payTimerRef.current !== null) window.clearTimeout(payTimerRef.current);
    };
  }, []);

  const handlePay = () => {
    if (payState === 'failed') {
      goTo('payment-failed');
      return;
    }
    if (payState === 'processing') return;

    setPayState('processing');
    payTimerRef.current = window.setTimeout(() => {
      setAutoRenewCancelled(false);
      updateProfile({
        membership: 'premium',
        isVerified: true,
        isSignedIn: true,
      });
      goTo('payment-success');
    }, 950);
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Checkout"
        onBack={() => goTo('otp', { otpFlow: 'premium' })}
      />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">Complete Payment</h1>
            <p className="text-body-sm text-on-surface-variant">
              Identity verified. Activate your Premium membership below.
            </p>
          </div>

          <StateSwitcher<PaymentState>
            ariaLabel="Payment state preview"
            value={payState}
            onChange={(next) => {
              if (payTimerRef.current !== null) window.clearTimeout(payTimerRef.current);
              setPayState(next);
            }}
            options={[
              { value: 'ready', label: 'Ready' },
              { value: 'processing', label: 'Processing' },
              { value: 'failed', label: 'Failed' },
            ]}
          />

          {payState === 'failed' && (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-lg p-md flex items-start gap-sm"
            >
              <Icon name="error" className="text-[20px] shrink-0 mt-xs" />
              <div className="flex flex-col gap-xs">
                <span className="text-label-lg">Payment Could Not Be Completed</span>
                <span className="text-body-sm">
                  Your registration and verification details are saved. Try again or choose another
                  payment method.
                </span>
              </div>
            </div>
          )}

          {payState === 'processing' && (
            <div className="bg-primary-container text-on-primary-container rounded-lg p-md flex items-center gap-md">
              <Icon name="progress_activity" className="text-[22px] animate-spin shrink-0" />
              <span className="text-body-sm">Connecting securely to Razorpay...</span>
            </div>
          )}

          {/* Plan Summary Card */}
          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="text-title-md text-on-surface">{planTitle}</span>
                <span className="text-body-sm text-on-surface-variant">{planSub}</span>
              </div>
              <span className="text-title-md text-on-surface tabular-nums shrink-0">{amount}</span>
            </div>
            <div className="pt-md border-t border-outline flex items-center justify-between gap-md">
              <span className="text-label-lg text-on-surface">Total Due Today</span>
              <span className="text-headline-lg text-primary tabular-nums">{amount}</span>
            </div>
          </article>

          {/* Payment Method */}
          <div className="bg-surface border border-outline rounded-lg p-lg flex items-center justify-between gap-md">
            <div className="flex items-center gap-md min-w-0">
              <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon
                  name={
                    state.paymentMethod === 'Credit / Debit Card'
                      ? 'credit_card'
                      : 'account_balance'
                  }
                  className="text-[20px]"
                />
              </span>
              <div className="flex flex-col min-w-0">
                <span className="text-body-md text-on-surface truncate">
                  {state.paymentMethod}
                </span>
                <span className="text-label-sm text-on-surface-variant">
                  Supports recurring renewal
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="text-label-lg text-primary hover:underline underline-offset-4 shrink-0"
            >
              Change
            </button>
          </div>

          <p className="text-label-sm text-on-surface-variant">
            Simulated demo checkout reflecting Razorpay billing flows. No real payment information
            is collected or charged.
          </p>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={handlePay}
            disabled={payState === 'processing'}
            className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change disabled:opacity-70"
          >
            <Icon name="lock" className="text-[18px]" />
            <span className="text-label-lg tabular-nums">
              {payState === 'processing' ? 'Authorizing...' : `Pay ${amount} Securely`}
            </span>
          </button>
        </footer>
      </main>

      {/* Alternative Payment Methods Bottom Sheet */}
      {sheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="alt-pay-heading"
          className="fixed inset-0 lg:absolute z-40 bg-on-background/40 flex items-end justify-center"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="bg-surface border-t border-outline rounded-t-xl p-xl w-full max-w-[440px] screen-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-lg">
              <h2 id="alt-pay-heading" className="text-title-md text-on-surface">
                Choose Payment Method
              </h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close"
                className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface-variant hover:text-on-surface"
              >
                <Icon name="close" className="text-[22px]" />
              </button>
            </div>
            <div className="flex flex-col gap-sm mb-sm">
              {PAYMENT_OPTIONS.map((opt) => {
                const selected = state.paymentMethod === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setPaymentMethod(opt.value);
                      setSheetOpen(false);
                    }}
                    className={`w-full min-h-[52px] px-lg rounded-md border flex items-center justify-between text-left transition-colors ${
                      selected
                        ? 'border-primary bg-primary-container/40'
                        : 'border-outline hover:border-primary'
                    }`}
                  >
                    <span className="text-body-md text-on-surface">{opt.display}</span>
                    <Icon
                      name={selected ? 'check_circle' : 'chevron_right'}
                      filled={selected}
                      className="text-primary text-[20px] shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* 40 · Payment Failed, Pending & Cancelled */
export function PaymentFailedScreen() {
  const { state, goTo } = useApp();
  const [issueState, setIssueState] = useState<PaymentIssueState>('failed');
  const isAnnual = state.billingCycle === 'annual';
  const planSummary = isAnnual
    ? 'Premium Annual Plan (₹1,250/year)'
    : 'Premium Monthly Plan (₹150/month)';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Payment Status"
        backLabel="Back to Checkout"
        onBack={() => goTo('payment')}
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<PaymentIssueState>
            ariaLabel="Payment issue state"
            value={issueState}
            onChange={setIssueState}
            options={[
              { value: 'failed', label: 'Failed' },
              { value: 'pending', label: 'Pending' },
              { value: 'cancelled', label: 'Cancelled' },
            ]}
          />

          {issueState === 'failed' && (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="credit_card_off" className="text-[24px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg">Payment Failed</h1>
                <p className="text-body-sm">
                  Your payment was declined by the issuing bank. Premium has not been activated.
                </p>
              </div>
            </div>
          )}

          {issueState === 'pending' && (
            <div
              role="status"
              className="bg-accent-container text-on-accent-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="hourglass_top" className="text-[24px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg">Pending Confirmation</h1>
                <p className="text-body-sm">
                  Awaiting Razorpay payment confirmation. Premium activates only after confirmed
                  payment success.
                </p>
              </div>
            </div>
          )}

          {issueState === 'cancelled' && (
            <div
              role="status"
              className="bg-surface-container text-on-surface rounded-lg p-lg flex items-start gap-md border border-outline"
            >
              <Icon name="cancel" className="text-[24px] shrink-0 text-on-surface-variant" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg">Payment Cancelled</h1>
                <p className="text-body-sm text-on-surface-variant">
                  You cancelled the checkout session before completion. No charge was made.
                </p>
              </div>
            </div>
          )}

          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-sm">
            <div className="flex items-center gap-sm text-success">
              <Icon name="verified_user" className="text-[18px] shrink-0" />
              <span className="text-label-md">Registration &amp; KYC Details Preserved</span>
            </div>
            <p className="text-body-sm text-on-surface-variant">
              Your verified identity and selected {planSummary} remain saved. You do not need to
              re-upload your ID.
            </p>
          </article>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => goTo('payment')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Retry Payment
          </button>
          <button
            type="button"
            onClick={() => goTo('payment', { openPaymentSheet: true })}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface text-on-surface border border-outline font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Change Payment Method
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 3.6 · Payment Success & Primary Assigned */
export function PaymentSuccessScreen() {
  const { state, setAutoRenewCancelled, updateProfile, goTo } = useApp();
  const isAnnual = state.billingCycle === 'annual';
  const amountPaid = isAnnual ? '₹1,250.00' : '₹150.00';
  const planName = isAnnual ? 'Annual Plan' : 'Monthly Plan';
  const primaryDevice = state.devices.find((d) => d.role === 'Primary') ?? state.devices[0];

  const handleContinue = () => {
    setAutoRenewCancelled(false);
    updateProfile({ membership: 'premium', isVerified: true, isSignedIn: true });
    goTo('home-dashboard', { replace: true });
  };

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />

      <main className="flex-1 px-page py-xl flex flex-col justify-between gap-xl">
        <section className="flex flex-col items-center text-center gap-lg pt-xl">
          <div className="w-16 h-16 rounded-full bg-success-container text-success flex items-center justify-center border border-success/20">
            <Icon name="check_circle" filled className="text-[34px]" />
          </div>

          <div className="flex flex-col gap-sm">
            <span className="px-md py-xs rounded-full bg-accent-container text-on-accent-container text-label-md mx-auto">
              Premium Activated
            </span>
            <h1 className="font-headline text-headline-md text-on-background text-balance">
              Welcome to Manujothi Premium
            </h1>
            <p className="text-body-lg text-on-surface-variant text-pretty">
              Your payment is confirmed and your membership is now active.
            </p>
          </div>

          {/* Receipt Summary */}
          <article className="w-full bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md text-left">
            <div className="flex items-center justify-between gap-md">
              <span className="text-body-sm text-on-surface-variant">Amount Paid</span>
              <span className="text-title-md text-on-surface tabular-nums">{amountPaid}</span>
            </div>
            <div className="flex items-center justify-between gap-md">
              <span className="text-body-sm text-on-surface-variant">Selected Plan</span>
              <span className="text-body-md text-on-surface">{planName}</span>
            </div>
            <div className="flex items-center justify-between gap-md">
              <span className="text-body-sm text-on-surface-variant">Status</span>
              <span className="text-label-md text-success">Active</span>
            </div>
          </article>

          {/* Primary Device Assignment */}
          <div className="w-full bg-surface-container-low border border-outline rounded-lg p-lg flex items-start gap-md text-left">
            <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <Icon name="smartphone" className="text-[20px]" />
            </span>
            <div className="flex flex-col gap-xs">
              <span className="text-label-lg text-on-surface">Primary Device Assigned</span>
              <p className="text-body-sm text-on-surface-variant">
                This device (
                <span className="text-on-surface font-medium">
                  {primaryDevice?.name ?? 'iPhone 15 Pro'}
                </span>
                ) is now your Primary device. You can link Secondary devices anytime from Profile.
              </p>
            </div>
          </div>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity duration-state-change"
          >
            <span className="text-label-lg">Continue to Manujothi</span>
          </button>
        </footer>
      </main>
    </div>
  );
}
