import React, { useState } from 'react';
import { ConfirmModal, Icon, StateSwitcher, StatusBar, TopHeader } from '../components/Chrome';
import { useApp } from '../context/AppContext';
import type { MembershipTier } from '../types';

/* 19 · Manage Subscription */
export function ManageSubscriptionScreen() {
  const { state, setAutoRenewCancelled, goTo, showToast } = useApp();
  const [view, setView] = useState<MembershipTier>(state.profile.membership);
  const [cancelOpen, setCancelOpen] = useState(false);

  const isAnnual = state.billingCycle === 'annual';
  const primaryDevice = state.devices.find((d) => d.role === 'Primary')?.name ?? 'iPhone 15 Pro';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <div className="flex flex-col flex-1">
        <StatusBar tone="dark" />
        <TopHeader
          title="Manage Subscription"
          onBack={() => goTo('profile')}
          backLabel="Back to Profile"
        />

        <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
          <section className="flex flex-col gap-lg">
            <StateSwitcher<MembershipTier>
              ariaLabel="Subscription view"
              value={view}
              onChange={setView}
              options={[
                { value: 'premium', label: 'Premium User' },
                { value: 'free', label: 'Free User' },
              ]}
            />

            {view === 'premium' ? (
              <div className="flex flex-col gap-lg">
                <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <div className="flex flex-col gap-xs">
                      <span className="text-label-sm text-on-surface-variant">Current Plan</span>
                      <h1 className="font-headline text-title-lg text-on-surface">
                        {isAnnual ? 'Premium Annual' : 'Premium Monthly'}
                      </h1>
                    </div>
                    <span
                      className={`px-md py-xs rounded-full text-label-md ${
                        state.autoRenewCancelled
                          ? 'bg-accent-container text-on-accent-container'
                          : 'bg-success-container text-on-success-container'
                      }`}
                    >
                      {state.autoRenewCancelled ? 'Ends Soon' : 'Active'}
                    </span>
                  </div>

                  <div className="pt-md border-t border-outline flex flex-col gap-sm">
                    <div className="flex justify-between gap-sm">
                      <span className="text-body-sm text-on-surface-variant">Billing Cycle</span>
                      <span className="text-body-md text-on-surface tabular-nums">
                        {isAnnual ? '₹1,250 / year' : '₹150 / month'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <span className="text-body-sm text-on-surface-variant">
                        {state.autoRenewCancelled ? 'Access Until' : 'Next Renewal'}
                      </span>
                      <span className="text-body-md text-on-surface tabular-nums">
                        {isAnnual ? '16 Dec 2027' : '16 Jan 2027'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-sm">
                      <span className="text-body-sm text-on-surface-variant shrink-0">
                        Primary Device
                      </span>
                      <span className="text-body-md text-on-surface truncate text-right">
                        {primaryDevice}
                      </span>
                    </div>
                  </div>
                </article>

                <div className="bg-surface border border-outline rounded-lg divide-y divide-outline overflow-hidden">
                  <button
                    type="button"
                    onClick={() => goTo('linked-devices')}
                    className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm hover:bg-surface-container-low transition-colors text-left"
                  >
                    <span className="text-body-md text-on-surface">Manage Linked Devices</span>
                    <Icon name="chevron_right" className="text-on-surface-variant text-[20px] shrink-0" />
                  </button>
                  {state.autoRenewCancelled ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAutoRenewCancelled(false);
                        showToast('Auto-renewal resumed');
                      }}
                      className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm text-left hover:bg-surface-container-low transition-colors"
                    >
                      <span className="text-body-md text-primary font-medium">
                        Resume Auto-Renewal
                      </span>
                      <Icon name="autorenew" className="text-primary text-[20px] shrink-0" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCancelOpen(true)}
                      className="w-full min-h-[56px] px-lg flex items-center justify-between gap-sm text-left hover:bg-error-container/30 transition-colors"
                    >
                      <span className="text-body-md text-error">Cancel Auto-Renewal</span>
                      <Icon name="chevron_right" className="text-error text-[20px] shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-lg">
                <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
                  <div className="flex items-center justify-between gap-sm">
                    <div className="flex flex-col gap-xs">
                      <span className="text-label-sm text-on-surface-variant">Current Plan</span>
                      <h1 className="font-headline text-title-lg text-on-surface">
                        Free Membership
                      </h1>
                    </div>
                    <span className="px-md py-xs rounded-full bg-surface-container text-on-surface-variant text-label-md">
                      Active
                    </span>
                  </div>
                  <p className="text-body-sm text-on-surface-variant">
                    Enjoy unlimited authenticated devices and full access to free books. Upgrade to
                    Premium for Primary &amp; Secondary device control.
                  </p>
                </article>

                <button
                  type="button"
                  onClick={() =>
                    goTo('upgrade-premium', { upgradeFrom: 'manage-subscription' })
                  }
                  className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity"
                >
                  <span className="text-label-lg">Upgrade to Premium</span>
                </button>
              </div>
            )}
          </section>
        </main>
      </div>

      <ConfirmModal
        open={cancelOpen}
        title="When Your Subscription Ends"
        cancelLabel="Keep Plan"
        confirmLabel="Confirm"
        confirmTone="error"
        onCancel={() => setCancelOpen(false)}
        onConfirm={() => {
          setCancelOpen(false);
          setAutoRenewCancelled(true);
          showToast('Auto-renewal cancelled');
          goTo('cancel-subscription');
        }}
      >
        Upon expiry or effective cancellation: Primary and Secondary device roles are removed,
        Linked Devices Management is hidden, and Free membership rules apply. Existing devices
        remain signed in until their next login, and your reading progress, bookmarks, and
        annotations are preserved.
      </ConfirmModal>
    </div>
  );
}

/* 20 · Upgrade to Premium */
export function UpgradeToPremiumScreen() {
  const { state, setBillingCycle, upgradeFrom, goTo } = useApp();
  const isAnnual = state.billingCycle === 'annual';

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Upgrade" onBack={() => goTo(upgradeFrom)} />

      <main className="flex-1 px-page py-lg flex flex-col justify-between gap-xl">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-md text-on-background">
              Upgrade to Premium
            </h1>
            <p className="text-body-sm text-on-surface-variant">
              Add Primary &amp; Secondary device control, secure QR device linking, and device
              activity history.
            </p>
          </div>

          {/* Plan Cards */}
          <div className="grid grid-cols-2 gap-md">
            <button
              type="button"
              aria-pressed={isAnnual}
              onClick={() => setBillingCycle('annual')}
              className={`bg-surface rounded-lg p-lg flex flex-col gap-xs text-left transition-colors ${
                isAnnual ? 'border-2 border-primary' : 'border border-outline'
              }`}
            >
              <span className="px-sm py-xs rounded-full bg-accent-container text-on-accent-container text-label-sm w-fit">
                Save ₹550
              </span>
              <span className="text-headline-lg text-on-surface tabular-nums pt-xs">₹1,250</span>
              <span className="text-body-sm text-on-surface-variant">Annual auto-pay</span>
            </button>

            <button
              type="button"
              aria-pressed={!isAnnual}
              onClick={() => setBillingCycle('monthly')}
              className={`bg-surface rounded-lg p-lg flex flex-col gap-xs text-left transition-colors ${
                !isAnnual ? 'border-2 border-primary' : 'border border-outline'
              }`}
            >
              <span className="px-sm py-xs rounded-full bg-surface-container text-on-surface text-label-sm w-fit">
                Flexible
              </span>
              <span className="text-headline-lg text-on-surface tabular-nums pt-xs">₹150</span>
              <span className="text-body-sm text-on-surface-variant">Monthly auto-pay</span>
            </button>
          </div>

          {/* Mandatory Primary Device Transfer Warning */}
          <div
            role="alert"
            className="bg-accent-container border border-accent rounded-lg p-lg flex items-start gap-md"
          >
            <Icon name="warning" className="text-on-accent-container text-[22px] shrink-0 mt-xs" />
            <div className="flex flex-col gap-xs">
              <span className="text-label-lg text-on-accent-container">
                Important Device Notice
              </span>
              <p className="text-body-sm text-on-accent-container">
                The purchasing device becomes Primary and all other authenticated devices will be
                remotely signed out after successful payment.
              </p>
            </div>
          </div>

          {/* Identity Verification Note */}
          <div className="bg-surface-container-low border border-outline rounded-lg p-md flex items-start gap-sm">
            <Icon name="verified_user" className="text-primary text-[18px] shrink-0 mt-xs" />
            <p className="text-label-md text-on-surface-variant">
              If you have not verified a government ID yet, you will complete verification before
              checkout.
            </p>
          </div>
        </section>

        <footer className="pb-lg">
          <button
            type="button"
            onClick={() => goTo('id-upload', { premiumEntry: 'upgrade-premium' })}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label hover:opacity-90 transition-opacity"
          >
            <span className="text-label-lg">Continue to Verification</span>
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 44 · Cancellation Confirmation */
export function CancelSubscriptionScreen() {
  const { updateProfile, goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader
        title="Cancel Subscription"
        onBack={() => goTo('manage-subscription')}
        backLabel="Back to Manage Subscription"
      />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline text-headline-md text-on-background">
              Cancellation Confirmed
            </h1>
            <p className="text-body-sm text-on-surface-variant">
              Recurring auto-pay has been turned off. Once your subscription ends, your account
              transitions to Free Membership.
            </p>
          </div>

          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <h2 className="text-title-md text-on-surface">Downgrade Rules (PRD V3.0)</h2>
            <ul className="flex flex-col gap-sm text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-sm">
                <Icon name="devices" className="text-primary text-[18px] shrink-0 mt-xs" />
                <span>
                  Primary &amp; Secondary device roles are removed and Linked Devices Management is
                  hidden.
                </span>
              </li>
              <li className="flex items-start gap-sm">
                <Icon name="login" className="text-primary text-[18px] shrink-0 mt-xs" />
                <span>
                  Existing devices remain authenticated until their next login; future logins follow
                  Free rules.
                </span>
              </li>
              <li className="flex items-start gap-sm">
                <Icon name="bookmark_added" className="text-success text-[18px] shrink-0 mt-xs" />
                <span>
                  All reading progress, bookmarks, highlights, and annotations remain preserved.
                </span>
              </li>
            </ul>
          </article>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => {
              updateProfile({ membership: 'free' });
              goTo('free-profile');
            }}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            View Free Member Profile
          </button>
          <button
            type="button"
            onClick={() => {
              updateProfile({ membership: 'free' });
              goTo('home');
            }}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Go to Free Member Home
          </button>
        </footer>
      </main>
    </div>
  );
}

/* 34 · Subscription Expired */
export function SubscriptionExpiredScreen() {
  const { updateProfile, setAutoRenewCancelled, goTo } = useApp();

  return (
    <div className="min-h-[100dvh] lg:min-h-full w-full bg-background flex flex-col justify-between screen-enter">
      <StatusBar tone="dark" />
      <TopHeader title="Subscription Status" onBack={() => goTo('manage-subscription')} />

      <main className="flex-1 px-page py-md flex flex-col justify-between gap-lg">
        <section className="flex flex-col gap-lg">
          <div className="bg-accent-container text-on-accent-container rounded-lg p-lg flex items-start gap-md">
            <Icon name="event_busy" className="text-[24px] shrink-0" />
            <div className="flex flex-col gap-xs">
              <h1 className="text-title-lg">Premium Plan Expired</h1>
              <p className="text-body-sm">
                Your account has transitioned to the Free membership tier.
              </p>
            </div>
          </div>

          <article className="bg-surface border border-outline rounded-lg p-lg flex flex-col gap-md">
            <h2 className="text-title-md text-on-surface">What Happens on Downgrade</h2>
            <ul className="flex flex-col gap-sm text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-sm">
                <Icon name="devices" className="text-primary text-[18px] shrink-0 mt-xs" />
                <span>
                  Primary and Secondary device roles are removed and Linked Devices Management is
                  hidden.
                </span>
              </li>
              <li className="flex items-start gap-sm">
                <Icon name="login" className="text-primary text-[18px] shrink-0 mt-xs" />
                <span>
                  Existing devices remain authenticated until their next login; future logins follow
                  Free rules.
                </span>
              </li>
              <li className="flex items-start gap-sm">
                <Icon name="bookmark_added" className="text-success text-[18px] shrink-0 mt-xs" />
                <span>
                  All reading progress, bookmarks, highlights, and annotations are preserved.
                </span>
              </li>
            </ul>
          </article>
        </section>

        <footer className="flex flex-col gap-sm pb-lg">
          <button
            type="button"
            onClick={() => goTo('premium-plan', { planEntry: 'subscription-expired' })}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Renew Premium
          </button>
          <button
            type="button"
            onClick={() => {
              updateProfile({ membership: 'free' });
              setAutoRenewCancelled(false);
              goTo('home');
            }}
            className="inline-flex items-center justify-center w-full min-h-[52px] px-xl rounded-md bg-surface border border-outline text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors"
          >
            Continue with Free
          </button>
        </footer>
      </main>
    </div>
  );
}
