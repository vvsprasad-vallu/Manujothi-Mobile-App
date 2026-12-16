import React, { useEffect, useRef, useState } from 'react';
import {
  BackButton,
  ConfirmModal,
  Icon,
  StateSwitcher,
  StatusBar,
  TopHeader,
} from '../components/Chrome';
import { useApp } from '../context/AppContext';
import { MAX_SECONDARY_DEVICES } from '../data/catalog';
import type { DeviceStatus, LinkedDevice, QrScanState } from '../types';

/* 21 · Linked Devices */
export function LinkedDevicesScreen() {
  const { state, removeDevice, goTo, showToast } = useApp();
  const [removeTarget, setRemoveTarget] = useState<LinkedDevice | null>(null);

  const primaryDevice = state.devices.find((d) => d.role === 'Primary') ?? state.devices[0];
  const secondaryDevices = state.devices.filter(
    (d) => d.role === 'Secondary' && d.status !== 'deactivated'
  );

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />

        {/* Top Bar */}
        <header className="px-page py-sm flex items-center justify-between shrink-0">
          <BackButton onClick={() => goTo('profile')} label="Back to Profile" />
          <span className="text-label-md text-on-surface-variant">Linked Devices</span>
          <button
            type="button"
            onClick={() => goTo('device-activity')}
            aria-label="Device Activity History"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-outline text-primary hover:bg-surface-container-low transition-colors shrink-0"
          >
            <Icon name="history" className="text-[20px]" />
          </button>
        </header>

        <main className="flex-1 px-page py-lg flex flex-col gap-xl pb-xl">
          {/* Primary Device */}
          {primaryDevice && (
            <section className="flex flex-col gap-sm">
              <h1 className="font-headline text-title-md text-on-background">Primary Device</h1>
              <article className="bg-surface border-2 border-primary rounded-lg p-lg flex flex-col gap-md">
                <div className="flex items-start justify-between gap-md">
                  <div className="flex items-center gap-md min-w-0">
                    <span className="w-10 h-10 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                      <Icon name={primaryDevice.iconName} className="text-[22px]" />
                    </span>
                    <div className="flex flex-col min-w-0">
                      <button
                        type="button"
                        onClick={() => goTo('device-details', { deviceId: primaryDevice.id })}
                        className="text-body-md text-on-surface font-semibold hover:text-primary hover:underline text-left truncate"
                      >
                        {primaryDevice.name}
                      </button>
                      <span className="text-label-sm text-primary">This Device · Primary</span>
                    </div>
                  </div>
                  <span className="px-sm py-xs rounded-full bg-success-container text-on-success-container text-label-sm shrink-0">
                    Authorized
                  </span>
                </div>
                <div className="pt-sm border-t border-outline flex justify-between text-label-sm text-on-surface-variant tabular-nums">
                  <span>Last login: {primaryDevice.lastLogin}</span>
                  <span>{primaryDevice.shortActive}</span>
                </div>
              </article>
            </section>
          )}

          {/* Secondary Devices */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-title-md text-on-background">Secondary Devices</h2>
              <span className="text-label-md text-on-surface-variant tabular-nums">
                {secondaryDevices.length} of {MAX_SECONDARY_DEVICES} used
              </span>
            </div>

            {secondaryDevices.length === 0 ? (
              <div className="bg-surface border border-outline rounded-lg p-xl text-center flex flex-col items-center gap-xs">
                <Icon name="devices" className="text-[28px] text-on-surface-variant" />
                <span className="text-body-md text-on-surface">No Secondary devices linked</span>
                <span className="text-body-sm text-on-surface-variant">
                  Generate a one-time QR code below to authorize a tablet or phone.
                </span>
              </div>
            ) : (
              secondaryDevices.map((dev) => (
                <article
                  key={dev.id}
                  className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md"
                >
                  <div className="flex items-start justify-between gap-md">
                    <div className="flex items-center gap-md min-w-0">
                      <span className="w-10 h-10 rounded-md bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                        <Icon name={dev.iconName} className="text-[22px]" />
                      </span>
                      <div className="flex flex-col min-w-0">
                        <button
                          type="button"
                          onClick={() => goTo('device-details', { deviceId: dev.id })}
                          className="text-body-md text-on-surface hover:text-primary hover:underline text-left truncate"
                        >
                          {dev.name}
                        </button>
                        <span className="text-label-sm text-on-surface-variant">
                          {dev.categoryLabel} · Authorized
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRemoveTarget(dev)}
                      className="text-label-md text-error hover:underline px-sm py-xs shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="pt-sm border-t border-outline flex justify-between text-label-sm text-on-surface-variant tabular-nums">
                    <span>Last login: {dev.lastLogin}</span>
                    <span>{dev.shortActive}</span>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* Actions */}
          <section className="flex flex-col gap-md">
            <button
              type="button"
              onClick={() => goTo('generate-qr')}
              className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity"
            >
              <Icon name="qr_code_2" className="text-[20px]" />
              <span className="text-label-lg">Link New Device</span>
            </button>

            <button
              type="button"
              onClick={() => goTo('device-activity')}
              className="inline-flex items-center justify-center gap-sm w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-primary font-label hover:bg-surface-container-low transition-colors"
            >
              <Icon name="history" className="text-[20px]" />
              <span className="text-label-lg">Device Activity History</span>
            </button>
          </section>
        </main>
      </div>

      <ConfirmModal
        open={Boolean(removeTarget)}
        title={`Remove ${removeTarget?.name ?? 'Device'}?`}
        confirmLabel="Remove Device"
        confirmTone="error"
        onCancel={() => setRemoveTarget(null)}
        onConfirm={() => {
          if (removeTarget) {
            removeDevice(removeTarget.id, 'removed');
            showToast(`Removed ${removeTarget.name}`);
          }
          setRemoveTarget(null);
        }}
      >
        This revokes device authorization immediately. If offline, the device will deactivate on its
        next application launch. Reading progress remains preserved.
      </ConfirmModal>
    </div>
  );
}

/* 22 · Generate QR Code */
export function GenerateQrCodeScreen() {
  const { state, goTo, showToast } = useApp();
  const [qrState, setQrState] = useState<'active' | 'expired'>('active');
  const [rotationKey, setRotationKey] = useState(0);

  const primaryName = state.devices.find((d) => d.role === 'Primary')?.name ?? 'iPhone 15 Pro';
  const isExpired = qrState === 'expired';
  const swapPattern = rotationKey % 2 === 1;

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Link New Device"
        onBack={() => goTo('linked-devices')}
        backLabel="Back to Linked Devices"
      />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col items-center text-center gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-background">
              One-Time Linking Code
            </h1>
            <p className="text-body-sm text-on-surface-variant">
              Initiated from your Primary device (
              <span className="text-on-surface font-medium">{primaryName}</span>).
            </p>
          </div>

          <div className="w-full">
            <StateSwitcher<'active' | 'expired'>
              ariaLabel="QR code status"
              value={qrState}
              onChange={setQrState}
              options={[
                { value: 'active', label: 'Active QR' },
                { value: 'expired', label: 'Expired QR' },
              ]}
            />
          </div>

          {/* QR Container */}
          <div className="w-full bg-surface border border-outline rounded-lg p-xl flex flex-col items-center gap-lg">
            {!isExpired ? (
              <div className="w-48 h-48 p-md bg-surface border border-outline rounded-md flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="One-time linking QR code">
                  <rect x="4" y="4" width="26" height="26" fill="none" stroke="#202C27" strokeWidth="5" />
                  <rect x="11" y="11" width="12" height="12" fill="#174B3D" />
                  <rect x="70" y="4" width="26" height="26" fill="none" stroke="#202C27" strokeWidth="5" />
                  <rect x="77" y="11" width="12" height="12" fill="#174B3D" />
                  <rect x="4" y="70" width="26" height="26" fill="none" stroke="#202C27" strokeWidth="5" />
                  <rect x="11" y="77" width="12" height="12" fill="#174B3D" />
                  <rect x={swapPattern ? '44' : '38'} y="8" width="6" height="6" fill="#202C27" />
                  <rect x={swapPattern ? '56' : '50'} y="8" width="6" height="6" fill="#202C27" />
                  <rect x="38" y="20" width="12" height="6" fill="#202C27" />
                  <rect x="56" y="20" width="6" height="6" fill="#202C27" />
                  <rect x="8" y="38" width="6" height="12" fill="#202C27" />
                  <rect x="20" y={swapPattern ? '38' : '44'} width="12" height="6" fill="#202C27" />
                  <rect x="40" y="40" width="20" height="20" rx="3" fill="#174B3D" />
                  <rect x="46" y="46" width="8" height="8" fill="#C6A15B" />
                  <rect x="68" y="38" width="6" height="12" fill="#202C27" />
                  <rect x="80" y={swapPattern ? '52' : '44'} width="12" height="6" fill="#202C27" />
                  <rect x="38" y="68" width="12" height="6" fill="#202C27" />
                  <rect x="56" y="68" width="6" height="12" fill="#202C27" />
                  <rect x="68" y="74" width="12" height="6" fill="#202C27" />
                  <rect x="86" y="74" width="8" height="14" fill="#202C27" />
                  <rect x={swapPattern ? '38' : '44'} y="84" width="18" height="6" fill="#202C27" />
                  <rect x="68" y="88" width="10" height="6" fill="#202C27" />
                </svg>
              </div>
            ) : (
              <div className="w-48 h-48 p-md bg-surface-container-low border border-outline rounded-md flex flex-col items-center justify-center gap-sm text-center">
                <Icon name="qr_code_2" className="text-error text-[32px]" />
                <span className="text-label-lg text-on-surface">QR Code Expired</span>
                <span className="text-label-sm text-on-surface-variant">
                  Generate a fresh code to continue
                </span>
              </div>
            )}

            <div className="flex items-center gap-xs">
              <span
                className={`w-2 h-2 rounded-full ${isExpired ? 'bg-error' : 'bg-success'}`}
              />
              <span
                className={`text-label-md ${isExpired ? 'text-error' : 'text-success'}`}
              >
                {isExpired
                  ? 'Expired · Generate a new code'
                  : 'Valid for single-use device linking'}
              </span>
            </div>
          </div>

          {/* Instructions */}
          <ol className="w-full text-left bg-surface-container-low border border-outline rounded-lg p-lg flex flex-col gap-sm text-body-sm text-on-surface-variant">
            <li>1. Open Manujothi on the device you want to link.</li>
            <li>
              2. Tap <span className="text-on-surface font-medium">Link Device with QR Code</span>{' '}
              on Sign In.
            </li>
            <li>3. Point the camera at this code to authorize it as a Secondary device.</li>
          </ol>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => {
              setQrState('active');
              setRotationKey((k) => k + 1);
              showToast('New one-time QR code generated');
            }}
            className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Generate New Code
          </button>
          <button
            type="button"
            onClick={() => goTo('scan-qr', { scanOrigin: 'generate-qr' })}
            className="inline-flex items-center justify-center w-full min-h-[44px] text-label-lg text-primary hover:underline underline-offset-4"
          >
            Preview Scanner View
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 23 · Scan QR Code */
export function ScanQrCodeScreen() {
  const { state, addSecondaryDevice, scanOrigin, goTo, showToast } = useApp();
  const [scanState, setScanState] = useState<QrScanState>('camera');
  const scanInitiatedRef = useRef(false);
  const secondaryCountRef = useRef(0);
  secondaryCountRef.current = state.devices.filter(
    (d) => d.role === 'Secondary' && d.status !== 'deactivated'
  ).length;

  const handleSimulateScan = () => {
    scanInitiatedRef.current = true;
    setScanState('verifying');
  };

  useEffect(() => {
    if (scanState !== 'verifying' || !scanInitiatedRef.current) return;
    const timer = window.setTimeout(() => {
      scanInitiatedRef.current = false;
      if (secondaryCountRef.current < MAX_SECONDARY_DEVICES) {
        addSecondaryDevice('New Linked Tablet');
        showToast('New Linked Tablet linked');
      }
      setScanState('success');
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [scanState, addSecondaryDevice, showToast]);

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Scan QR Code" onBack={() => goTo(scanOrigin)} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-background">
              Link Secondary Device
            </h1>
            <p className="text-body-sm text-on-surface-variant">
              Align the QR code displayed on your Primary device inside the frame.
            </p>
          </div>

          <StateSwitcher<QrScanState>
            ariaLabel="Scanner state"
            value={scanState}
            onChange={(next) => {
              scanInitiatedRef.current = false;
              setScanState(next);
            }}
            options={[
              { value: 'camera', label: 'Camera' },
              { value: 'verifying', label: 'Verifying' },
              { value: 'invalid', label: 'Expired' },
              { value: 'success', label: 'Linked' },
            ]}
          />

          {scanState === 'camera' && (
            <button
              type="button"
              onClick={handleSimulateScan}
              aria-label="Tap to simulate scanning QR code"
              className="w-full aspect-square rounded-lg bg-on-surface text-surface flex flex-col items-center justify-center p-xl relative overflow-hidden hover:opacity-95 transition-opacity"
            >
              <div className="w-52 h-52 border-2 border-accent rounded-lg flex items-center justify-center">
                <Icon name="qr_code_scanner" className="text-accent text-[40px]" />
              </div>
              <span className="text-label-md text-surface/80 mt-lg">
                Searching for QR code...
              </span>
            </button>
          )}

          {scanState === 'verifying' && (
            <div className="bg-surface border border-outline rounded-lg p-2xl flex flex-col items-center text-center gap-md">
              <Icon name="progress_activity" className="text-primary text-[36px] animate-spin" />
              <span className="text-title-md text-on-surface">Authorizing Device</span>
              <span className="text-body-sm text-on-surface-variant">
                Validating subscription and synchronizing reading progress...
              </span>
            </div>
          )}

          {scanState === 'invalid' && (
            <div className="bg-error-container text-on-error-container rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <Icon name="error" className="text-[36px]" />
              <div className="flex flex-col gap-xs">
                <span className="text-title-md">Invalid or Expired QR Code</span>
                <span className="text-body-sm">
                  Generate a fresh QR code on your Primary device and scan again.
                </span>
              </div>
              <button
                type="button"
                onClick={() => goTo('qr-failed')}
                className="inline-flex items-center justify-center min-h-[48px] px-xl rounded-md bg-surface text-on-surface border border-outline text-label-lg hover:bg-surface-container-low transition-colors"
              >
                View Failure &amp; Recovery
              </button>
            </div>
          )}

          {scanState === 'success' && (
            <div className="bg-surface border border-outline rounded-lg p-xl flex flex-col items-center text-center gap-md">
              <Icon name="check_circle" filled className="text-success text-[40px]" />
              <div className="flex flex-col gap-xs">
                <span className="text-title-md text-on-surface">Device Linked Successfully</span>
                <span className="text-body-sm text-on-surface-variant">
                  This device is now authorized as a{' '}
                  <span className="text-on-surface font-medium">Secondary device</span>. Your books
                  and progress are ready.
                </span>
              </div>
              <button
                type="button"
                onClick={() => goTo('home-dashboard', { replace: true })}
                className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary text-label-lg hover:opacity-90 transition-opacity"
              >
                Continue to Home
              </button>
            </div>
          )}
        </section>

        <footer className="pb-lg text-center">
          <button
            type="button"
            onClick={() => goTo('device-replacement')}
            className="text-label-md text-primary hover:underline underline-offset-4"
          >
            Simulate Device Limit Reached →
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 43 · QR Linking Failed & Invalid QR */
export function QrLinkingFailedScreen() {
  const { goTo } = useApp();
  const [errTab, setErrTab] = useState<'expired' | 'invalid'>('expired');

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="QR Linking Error"
        onBack={() => goTo('scan-qr')}
        backLabel="Back to Scan QR"
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<'expired' | 'invalid'>
            ariaLabel="QR error type"
            value={errTab}
            onChange={setErrTab}
            options={[
              { value: 'expired', label: 'Expired QR' },
              { value: 'invalid', label: 'Invalid QR' },
            ]}
          />

          {errTab === 'expired' ? (
            <div
              role="alert"
              className="bg-accent-container text-on-accent-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="qr_code_2" className="text-[24px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg">One-Time QR Code Expired</h1>
                <p className="text-body-sm">
                  Generate a fresh one-time QR code on your Primary device and scan again.
                </p>
              </div>
            </div>
          ) : (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-lg p-lg flex items-start gap-md"
            >
              <Icon name="gpp_bad" className="text-[24px] shrink-0" />
              <div className="flex flex-col gap-xs">
                <h1 className="text-title-lg">Invalid QR Code</h1>
                <p className="text-body-sm">
                  This code is not a valid Manujothi device authorization token or has already been
                  used.
                </p>
              </div>
            </div>
          )}
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => goTo('generate-qr')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Regenerate QR on Primary
          </button>
          <button
            type="button"
            onClick={() => goTo('scan-qr')}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Scan Again
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 24 · Device Replacement */
export function DeviceReplacementScreen() {
  const { state, removeDevice, goTo, goBack, showToast } = useApp();
  const secondaryDevices = state.devices.filter(
    (d) => d.role === 'Secondary' && d.status !== 'deactivated'
  );
  const [selectedId, setSelectedId] = useState<string>(secondaryDevices[0]?.id ?? '');
  const [confirmOpen, setConfirmOpen] = useState(false);

  const selectedDevice =
    secondaryDevices.find((d) => d.id === selectedId) ?? secondaryDevices[0];

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Device Limit Reached" onBack={() => goBack('linked-devices')} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-lg">
          <div className="bg-accent-container border border-accent rounded-lg p-lg flex items-start gap-md">
            <Icon name="devices" className="text-on-accent-container text-[22px] shrink-0 mt-xs" />
            <div className="flex flex-col gap-xs">
              <h1 className="text-title-md text-on-accent-container">
                Secondary Device Limit Reached
              </h1>
              <p className="text-body-sm text-on-accent-container">
                Your account currently has {secondaryDevices.length} of {MAX_SECONDARY_DEVICES}{' '}
                Secondary devices linked. Select a device below to replace and continue linking.
              </p>
            </div>
          </div>

          {secondaryDevices.length === 0 ? (
            <div className="bg-surface border border-outline rounded-lg p-xl text-center flex flex-col items-center gap-sm">
              <Icon name="check_circle" className="text-success text-[30px]" />
              <span className="text-title-md text-on-surface">Slot Available</span>
              <span className="text-body-sm text-on-surface-variant">
                You have an open Secondary device slot and can link directly via QR code.
              </span>
            </div>
          ) : (
            <div
              className="flex flex-col gap-md"
              role="radiogroup"
              aria-label="Select Secondary device to replace"
            >
              {secondaryDevices.map((dev) => {
                const selected = dev.id === selectedDevice?.id;
                const shortLogin = dev.lastLogin.replace(/\s+\d{4}$/, '');
                return (
                  <button
                    key={dev.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedId(dev.id)}
                    className={`w-full bg-surface rounded-lg p-lg flex items-center justify-between text-left transition-colors ${
                      selected ? 'border-2 border-primary' : 'border border-outline'
                    }`}
                  >
                    <div className="flex items-center gap-md min-w-0">
                      <Icon
                        name={dev.iconName}
                        className={`text-[24px] shrink-0 ${
                          selected ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      />
                      <div className="flex flex-col min-w-0">
                        <span className="text-body-md text-on-surface truncate">{dev.name}</span>
                        <span className="text-label-sm text-on-surface-variant tabular-nums">
                          {dev.shortActive} · Last login {shortLogin}
                        </span>
                      </div>
                    </div>
                    <Icon
                      name={selected ? 'check_circle' : 'radio_button_unchecked'}
                      filled={selected}
                      className={`text-[24px] shrink-0 ${
                        selected ? 'text-primary' : 'text-outline-variant'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <footer className="pb-lg">
          {selectedDevice ? (
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Replace Selected Device
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goTo('scan-qr')}
              className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Continue to Scan QR
            </button>
          )}
        </footer>
      </main>

      <ConfirmModal
        open={confirmOpen && Boolean(selectedDevice)}
        title="Confirm Device Replacement"
        confirmLabel="Confirm & Continue"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          if (selectedDevice) {
            removeDevice(selectedDevice.id, 'replaced');
            showToast(`${selectedDevice.name} deactivated`);
          }
          setConfirmOpen(false);
          goTo('scan-qr');
        }}
      >
        <span className="text-on-surface font-medium">{selectedDevice?.name}</span> will be
        deactivated and its history preserved. You can then continue linking the new Secondary
        device.
      </ConfirmModal>
    </div>
  );
}

/* 35 · Device Details & Actions */
export function DeviceDetailsScreen() {
  const {
    state,
    activeDeviceId,
    transferPrimaryDevice,
    removeDevice,
    goTo,
    showToast,
  } = useApp();

  const [removedSnapshot, setRemovedSnapshot] = useState<LinkedDevice | null>(null);

  const device =
    removedSnapshot ??
    state.devices.find((d) => d.id === activeDeviceId) ??
    state.devices.find((d) => d.role === 'Secondary' && d.status !== 'deactivated') ??
    state.devices[0];

  const [devState, setDevState] = useState<DeviceStatus>(device?.status ?? 'authorized');
  const [transferDone, setTransferDone] = useState(false);
  const [transferOpen, setTransferOpen] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);

  if (!device) return null;

  const badgeConfig: Record<DeviceStatus, { label: string; cls: string }> = {
    authorized: {
      label: 'Authorized',
      cls: 'bg-success-container text-on-success-container',
    },
    deactivated: {
      label: 'Deactivated',
      cls: 'bg-error-container text-on-error-container',
    },
    inactive90: {
      label: 'Inactive 90d',
      cls: 'bg-error-container text-on-error-container',
    },
  };

  const alertMessage =
    devState === 'deactivated'
      ? 'This device has been deactivated remotely. Reading progress synced before revocation.'
      : 'Automatically deactivated after 90 days of inactivity. Re-link via QR from your Primary device.';

  const displayedLastActive =
    devState === 'authorized'
      ? device.lastActive
      : devState === 'deactivated'
        ? device.lastLogin
        : '15 Sep 2026 (91 days ago)';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Device Details"
        onBack={() => goTo('linked-devices')}
        backLabel="Back to Linked Devices"
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg pb-xl">
        <section className="flex flex-col gap-lg">
          <StateSwitcher<DeviceStatus>
            ariaLabel="Device status preview"
            value={devState}
            onChange={setDevState}
            options={[
              { value: 'authorized', label: 'Authorized' },
              { value: 'deactivated', label: 'Deactivated' },
              { value: 'inactive90', label: '90-Day Rule' },
            ]}
          />

          {/* Device Summary */}
          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-start justify-between gap-md">
              <div className="flex items-center gap-md min-w-0">
                <span className="w-11 h-11 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Icon name={device.iconName} className="text-[24px]" />
                </span>
                <div className="flex flex-col min-w-0">
                  <h1 className="text-title-lg text-on-surface truncate">{device.name}</h1>
                  <span className="text-body-sm text-on-surface-variant truncate">
                    {device.role} Device · {device.platform}
                  </span>
                </div>
              </div>
              <span
                className={`px-sm py-xs rounded-full text-label-sm shrink-0 ${badgeConfig[devState].cls}`}
              >
                {badgeConfig[devState].label}
              </span>
            </div>

            <div className="pt-md border-t border-outline flex flex-col gap-xs text-body-sm tabular-nums">
              <div className="flex justify-between gap-sm">
                <span className="text-on-surface-variant shrink-0">Last Login</span>
                <span className="text-on-surface truncate text-right">{device.lastLogin}</span>
              </div>
              <div className="flex justify-between gap-sm">
                <span className="text-on-surface-variant shrink-0">Last Active</span>
                <span className="text-on-surface truncate text-right">{displayedLastActive}</span>
              </div>
            </div>
          </article>

          {devState !== 'authorized' && (
            <div
              role="alert"
              className="bg-error-container text-on-error-container rounded-lg p-md flex items-start gap-sm"
            >
              <Icon name="gpp_bad" className="text-[20px] shrink-0 mt-xs" />
              <span className="text-body-sm">{alertMessage}</span>
            </div>
          )}

          {transferDone && (
            <div
              role="status"
              className="bg-success-container text-on-success-container rounded-lg p-md flex items-center gap-sm"
            >
              <Icon name="check_circle" className="text-[20px] shrink-0" />
              <span className="text-body-sm">
                Primary ownership transferred. Previous Primary device signed out.
              </span>
            </div>
          )}
        </section>

        {!removedSnapshot && devState === 'authorized' && device.role === 'Secondary' && (
          <footer className="flex flex-col gap-sm">
            <button
              type="button"
              onClick={() => setTransferOpen(true)}
              className="w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Make Primary Device
            </button>
            <button
              type="button"
              onClick={() => setSignOutOpen(true)}
              className="w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-error font-label text-label-lg hover:bg-error-container/30 transition-colors"
            >
              Remote Sign Out
            </button>
          </footer>
        )}
      </main>

      <ConfirmModal
        open={transferOpen}
        title="Transfer Primary Ownership?"
        confirmLabel="Confirm Transfer"
        onCancel={() => setTransferOpen(false)}
        onConfirm={() => {
          transferPrimaryDevice(device.id);
          setTransferOpen(false);
          setTransferDone(true);
          showToast('Primary ownership transferred');
        }}
      >
        {device.name} will become your Primary device, and your previous Primary device will be
        signed out after syncing reading progress.
      </ConfirmModal>

      <ConfirmModal
        open={signOutOpen}
        title="Sign Out This Device?"
        confirmLabel="Sign Out Device"
        confirmTone="error"
        onCancel={() => setSignOutOpen(false)}
        onConfirm={() => {
          setRemovedSnapshot({ ...device, status: 'deactivated' });
          removeDevice(device.id, 'removed');
          setSignOutOpen(false);
          setDevState('deactivated');
          showToast(`${device.name} deactivated`);
        }}
      >
        Authorization will be revoked immediately. If the device is offline, it will deactivate on
        its next launch.
      </ConfirmModal>
    </div>
  );
}

/* 25 · Device Activity History */
export function DeviceActivityHistoryScreen() {
  const { state, goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />
        <TopHeader
          title="Activity History"
          onBack={() => goTo('linked-devices')}
          backLabel="Back to Linked Devices"
        />

        <main className="flex-1 px-page py-lg flex flex-col gap-xl pb-xl">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-background">
              Device Activity History
            </h1>
            <p className="text-body-sm text-on-surface-variant">
              Read-only chronological record of device authorization and membership events.
            </p>
          </div>

          <ol className="relative border-l border-outline ml-sm pl-lg flex flex-col gap-lg">
            {state.deviceActivity.map((item) => (
              <li key={item.id} className="flex flex-col gap-xs">
                <div className="flex items-baseline justify-between gap-sm">
                  <span className="text-label-lg text-on-surface min-w-0">{item.title}</span>
                  <span className="text-label-sm text-on-surface-variant tabular-nums shrink-0">
                    {item.timestamp}
                  </span>
                </div>
                <span className="text-body-sm text-on-surface-variant">{item.detail}</span>
              </li>
            ))}
          </ol>
        </main>
      </div>
    </div>
  );
}
