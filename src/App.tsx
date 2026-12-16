import React from 'react';
import { DeviceFrame } from './components/Chrome';
import { AppProvider, useApp } from './context/AppContext';
import { ForgotPasswordScreen, SignInScreen, SystemStatesScreen } from './screens/AppViews';
import {
  DeviceActivityHistoryScreen,
  DeviceDetailsScreen,
  DeviceReplacementScreen,
  GenerateQrCodeScreen,
  LinkedDevicesScreen,
  QrLinkingFailedScreen,
  ScanQrCodeScreen,
} from './screens/DeviceScreens';
import {
  FreeRegistrationScreen,
  OtpRecoveryScreen,
  OtpVerificationScreen,
  RegistrationSuccessScreen,
} from './screens/FreeFlowScreens';
import {
  AboutAppScreen,
  AboutRegistrationScreen,
  LanguageSelectionScreen,
  MembershipSelectionScreen,
  SplashLaunchScreen,
  WelcomeScreen,
} from './screens/OnboardingScreens';
import {
  IdUploadScreen,
  KycFailedScreen,
  OcrFailureScreen,
  PaymentCheckoutScreen,
  PaymentFailedScreen,
  PaymentSuccessScreen,
  PremiumPlanScreen,
  ReviewDetailsScreen,
  SurepassVerificationScreen,
} from './screens/PremiumFlowScreens';
import {
  EditProfileScreen,
  FreeMemberProfileScreen,
  HelpPrivacyScreen,
  MyProfileScreen,
  ReadingPreferencesScreen,
} from './screens/ProfileScreens';
import {
  BookDetailsScreen,
  BookLibraryScreen,
  BookSearchScreen,
  FreeMemberHomeScreen,
  HomeDashboardScreen,
} from './screens/ReadingScreens';
import { BookReaderScreen, SavedCollectionsScreen } from './screens/SavedAndReaderScreens';
import {
  CancelSubscriptionScreen,
  ManageSubscriptionScreen,
  SubscriptionExpiredScreen,
  UpgradeToPremiumScreen,
} from './screens/SubscriptionScreens';
import type { ScreenId } from './types';

function ActiveScreen() {
  const { screen, state, activeBookId, activeDeviceId, languageMode } = useApp();

  React.useEffect(() => {
    const titles: Record<ScreenId, string> = {
      splash: 'Manujothi — Multilingual Spiritual Reading Platform',
      welcome: 'Welcome — Manujothi',
      'about-app': 'About App — Manujothi',
      'about-registration': 'About Registration — Manujothi',
      languages:
        languageMode === 'preferences'
          ? 'Language Preferences — Manujothi'
          : 'Language Selection — Manujothi',
      membership: 'Free vs Premium — Manujothi',
      'free-registration': 'Free Registration — Manujothi',
      otp: 'OTP Verification — Manujothi',
      'otp-recovery': 'OTP Recovery — Manujothi',
      'registration-success': 'Registration Success — Manujothi',
      'premium-plan': 'Premium Plan Selection — Manujothi',
      'id-upload': 'Government ID Upload — Manujothi',
      'ocr-failure': 'OCR Failure & Retry — Manujothi',
      'review-details': 'Review & Verify Details — Manujothi',
      surepass: 'Identity Verification — Manujothi',
      'kyc-failed': 'KYC Verification Failed & Retry — Manujothi',
      payment: 'Payment Checkout — Manujothi',
      'payment-failed': 'Payment Status — Manujothi',
      'payment-success': 'Payment Successful — Manujothi',
      'sign-in': 'Sign In — Manujothi',
      'forgot-password': 'Forgot & Reset Password — Manujothi',
      'home-dashboard': 'Home Dashboard — Manujothi',
      home: 'Free Member Home — Manujothi',
      library: 'Book Library — Manujothi',
      search: 'Search Books — Manujothi',
      'book-details': 'Book Details — Manujothi',
      saved: 'Saved Collections — Manujothi',
      reader: 'Reader — Manujothi',
      profile: 'My Profile — Manujothi',
      'free-profile': 'Free Member Profile — Manujothi',
      'edit-profile': 'Edit Profile — Manujothi',
      'reading-preferences': 'Reading Preferences — Manujothi',
      'help-privacy': 'Help & Privacy — Manujothi',
      'manage-subscription': 'Manage Subscription — Manujothi',
      'upgrade-premium': 'Upgrade to Premium — Manujothi',
      'cancel-subscription': 'Cancellation Confirmation — Manujothi',
      'subscription-expired': 'Subscription Expired — Manujothi',
      'linked-devices': 'Linked Devices — Manujothi',
      'generate-qr': 'Generate QR Code — Manujothi',
      'scan-qr': 'Scan QR Code — Manujothi',
      'qr-failed': 'QR Linking Error — Manujothi',
      'device-replacement': 'Device Replacement — Manujothi',
      'device-details': 'Device Details & Actions — Manujothi',
      'device-activity': 'Device Activity History — Manujothi',
      'system-states': 'System & Network States — Manujothi',
    };
    document.title = titles[screen];
  }, [screen, languageMode]);

  const frameBgClass =
    screen === 'splash'
      ? 'bg-primary'
      : screen === 'reader'
        ? state.readerTheme === 'dark'
          ? 'bg-reader-dark-bg'
          : state.readerTheme === 'sepia'
            ? 'bg-reader-sepia-bg'
            : 'bg-reader-light-bg'
        : 'bg-background';

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return <SplashLaunchScreen />;
      case 'welcome':
        return <WelcomeScreen />;
      case 'about-app':
        return <AboutAppScreen />;
      case 'about-registration':
        return <AboutRegistrationScreen />;
      case 'languages':
        return <LanguageSelectionScreen />;
      case 'membership':
        return <MembershipSelectionScreen />;
      case 'free-registration':
        return <FreeRegistrationScreen />;
      case 'otp':
        return <OtpVerificationScreen />;
      case 'otp-recovery':
        return <OtpRecoveryScreen />;
      case 'registration-success':
        return <RegistrationSuccessScreen />;
      case 'premium-plan':
        return <PremiumPlanScreen />;
      case 'id-upload':
        return <IdUploadScreen />;
      case 'ocr-failure':
        return <OcrFailureScreen />;
      case 'review-details':
        return <ReviewDetailsScreen />;
      case 'surepass':
        return <SurepassVerificationScreen />;
      case 'kyc-failed':
        return <KycFailedScreen />;
      case 'payment':
        return <PaymentCheckoutScreen />;
      case 'payment-failed':
        return <PaymentFailedScreen />;
      case 'payment-success':
        return <PaymentSuccessScreen />;
      case 'sign-in':
        return <SignInScreen />;
      case 'forgot-password':
        return <ForgotPasswordScreen />;
      case 'home-dashboard':
        return <HomeDashboardScreen />;
      case 'home':
        return <FreeMemberHomeScreen />;
      case 'library':
        return <BookLibraryScreen />;
      case 'search':
        return <BookSearchScreen />;
      case 'book-details':
        return <BookDetailsScreen />;
      case 'saved':
        return <SavedCollectionsScreen />;
      case 'reader':
        return <BookReaderScreen key={activeBookId} />;
      case 'profile':
        return <MyProfileScreen />;
      case 'free-profile':
        return <FreeMemberProfileScreen />;
      case 'edit-profile':
        return <EditProfileScreen />;
      case 'reading-preferences':
        return <ReadingPreferencesScreen />;
      case 'help-privacy':
        return <HelpPrivacyScreen />;
      case 'manage-subscription':
        return <ManageSubscriptionScreen />;
      case 'upgrade-premium':
        return <UpgradeToPremiumScreen />;
      case 'cancel-subscription':
        return <CancelSubscriptionScreen />;
      case 'subscription-expired':
        return <SubscriptionExpiredScreen />;
      case 'linked-devices':
        return <LinkedDevicesScreen />;
      case 'generate-qr':
        return <GenerateQrCodeScreen />;
      case 'scan-qr':
        return <ScanQrCodeScreen />;
      case 'qr-failed':
        return <QrLinkingFailedScreen />;
      case 'device-replacement':
        return <DeviceReplacementScreen />;
      case 'device-details':
        return <DeviceDetailsScreen key={activeDeviceId} />;
      case 'device-activity':
        return <DeviceActivityHistoryScreen />;
      case 'system-states':
        return <SystemStatesScreen />;
      default:
        return <SplashLaunchScreen />;
    }
  };

  return <DeviceFrame frameBgClass={frameBgClass}>{renderScreen()}</DeviceFrame>;
}

export default function App() {
  return (
    <AppProvider>
      <ActiveScreen />
    </AppProvider>
  );
}
