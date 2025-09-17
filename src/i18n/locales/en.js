export default {
  // Common
  common: {
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    submit: 'Submit',
    reset: 'Reset',
    close: 'Close',
    open: 'Open',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    language: 'Language'
  },
  
  // Navigation
  nav: {
    home: 'Home',
    dashboard: 'Dashboard',
    account: 'Account',
    settings: 'Settings',
    logout: 'Logout',
    login: 'Login',
    loginRegister: 'Login / Register',
    transaction: 'Transaction',
    accountSettings: 'Account Settings',
    connectWallet: 'Connect Wallet',
    wallet: 'Wallet'
  },
  
  // Home page
  home: {
    supplyChain: 'Supply Chain',
    loginSignUp: 'Login / Sign Up',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    mainTitle: 'The world\'s first<br><span class="highlight">DAO</span> for blockchain-anchored physical gold',
    subtitle: '1 gram of gold = 1 token',
    description: 'Gold-Backed Token, a digital asset fully backed by physical gold,<br>utilizes smart contracts and blockchain technology to enable<br>end-to-end tracking of production, circulation, and global transactions.',
    buyVGAU: 'Buy VGAU',
    whitepaper: 'Whitepaper',
    totalTVL: 'Total TVL (VGAU)',
    totalGoldStaked: 'Total Gold Staked',
    totalGoldTrading: 'Total Gold Trading Volume',
    instantRedemption: 'Instant Gold Redemption',
    redemptionSubtitle: 'Easy Gold Redemption - Secure & Reliable',
    applyNow: 'Apply Now',
    fourAdvantages: 'Four Key Advantages of DAO',
    advantagesSubtitle: 'Gold-Pegged Token - Digitizing Physical Gold on Blockchain',
    advantagesDescription: '*Each token is 1:1 backed by 1 gram of London Good Delivery gold bars, with real-time price alignment to LBMA gold benchmarks.',
    natureOfGold: 'Nature of Physical Gold',
    natureDescription: 'Each token is 100% backed by 1 gram of physical gold, representing a gold-backed security token with price directly pegged to the spot gold market',
    borderlessTransfer: 'Borderless Value Transfer',
    borderlessDescription: '24/7 Global Trading Market with Fiat & Crypto On-Ramps',
    blockchainTech: 'Blockchain Technology Empowerment',
    blockchainDescription: 'Smart contracts automatically execute issuance/redemption/dividends Blockchain explorer provides real-time visibility into asset balances and flows',
    tripleSafeguard: 'Triple-Asset Safeguard Mechanism',
    safeguardDescription: 'Physical Asset Backing: Direct sourcing from premium African gold mines (Ghana/South Africa) | Custody Network: LBMA-certified London + SGX Singapore + DGCX Dubai | Quarterly audits by Big Four accounting firms',
    footerSlogan: 'Smart Contract-Powered Digitization, Tokenization & Global Circulation of Gold Assets',
    aboutUs: 'About Us',
    transparency: 'Transparency',
    reviewCustody: 'Review and Custody Institution',
    legalTerms: 'Legal Terms',
    reportReserve: 'Report Reserve',
    relatedDocs: 'Related Documents',
    contactUs: 'Contact Us',
    mediaAssets: 'Media Assets',
    copyright: '版权所有版权© 2024 GOLD Pegout. All rights reserved.'
  },
  
  // Authentication
  auth: {
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password',
    rememberMe: 'Remember Me',
    loginWithWallet: 'Login with Wallet',
    twoFactorAuth: 'Two-Factor Authentication',
    verificationCode: 'Verification Code',
    resendCode: 'Resend Code',
    signIn: 'Sign in',
    signUp: 'Sign up',
    signUpNow: 'Don\'t have an account? Sign up now',
    passwordForgotten: 'Password forgotten?',
    enterEmail: 'Please enter your email',
    enterPassword: 'Please enter your password',
    enterConfirmPassword: 'Please confirm your password',
    fillEmailPassword: 'Please fill in email and password',
    loginFailed: 'Login failed, please check email and password',
    loginSuccess: 'Login successful',
    registerSuccess: 'Registration successful',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    confirmPasswordRequired: 'Confirm password is required',
    passwordsNotMatch: 'Passwords do not match',
    invalidEmail: 'Invalid email format',
    passwordTooShort: 'Password must be at least 6 characters',
    invitationCode: 'Invitation Code',
    enterInvitationCode: 'Please enter invitation code',
    agreeTerms: 'I agree to the Terms of Service and Privacy Policy',
    mustAgreeTerms: 'You must agree to the terms and conditions',
    resetPassword: 'Reset Password',
    sendResetCode: 'Send Reset Code',
    enterResetCode: 'Please enter the reset code',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    resetCodeSent: 'Reset code sent to your email',
    passwordResetSuccess: 'Password reset successful',
    invalidResetCode: 'Invalid reset code',
    resetCodeExpired: 'Reset code has expired',
    backToLogin: 'Back to Login',
    copyright: 'Copyright Privacy Agreement © 2024 GOLD Pegged. All rights reserved',
    username: 'Username',
    cannotBeChanged: 'cannot be changed',
    enterUsername: 'Enter your username',
    loginPassword: 'Login Password',
    reEnterPassword: 'Re-enter password',
    inviter: 'Inviter',
    optional: 'optional',
    enterVerificationCode: 'Please enter the verification code',
    resendVerificationCode: 'Resend verification code',
    agreeTermsAndConditions: 'I agree to the Terms of Service and Privacy Policy',
    alreadyHaveAccount: 'Already have an account? Login now',
    emailVerificationCode: 'Email Verification Code',
    getEmailVerification: 'Get email verification',
    sent: 'Sent',
    resetting: 'Resetting...',
    done: 'Done',
    gotAccount: 'Got an account? Sign in here',
    // Validation hints
    usernameHint: '3-50 characters, letters, numbers, and underscores only',
      passwordHint: '',
    emailHint: 'Please enter a valid email address',
    verificationCodeHint: '6-digit verification code',
    confirmPasswordHint: 'Passwords must match',
    cantVerify: 'Can\'t verify? Contact Support',
    // Additional validation messages
    passwordsNotConsistent: 'The two passwords entered are inconsistent',
    usernameFormatError: 'Username must be 3-50 characters, letters, numbers, or underscores only',
    emailFormatError: 'Please enter a valid email address',
      passwordLengthError: 'Password must be at least 8 characters, including uppercase, lowercase, numbers, and special symbols',
    usernameAlreadyTaken: 'Username is already taken',
    emailAlreadyTaken: 'Email is already taken',
    pleaseEnterEmail: 'Please enter email address first',
    verificationCodeSent: 'Verification code sent to your email',
    pleaseEnterVerificationCode: 'Please enter verification code',
    verificationCodeFormatError: 'Verification code must be 6 digits',
    twoFASuccessButProcessFailed: '2FA verification successful, but processing failed. Please refresh the page and try again',
    emailNotRegistered: 'This email is not registered'
  },
  
  // Dashboard
  dashboard: {
    mainTitle: 'The world\'s first',
    mainTitleSuffix: 'for blockchain-anchored physical gold',
    accountAssets: 'Account Assets',
    from: 'From',
    enterAmountToExchange: 'Enter Amount to Exchange',
    currentNetwork: 'Current network',
    to: 'To',
    requiredAmount: 'Required Amount',
    processing: 'Processing...',
    exchange: 'Exchange',
    platformTitle: 'Secure and Transparent Digital Gold Asset Management Platform',
    platformMarketPrice: 'Platform Market Price',
    currentGoldRate: 'Current Gold Rate',
    contractVgauBalance: 'Contract VGAU Balance',
    remainingQuantity: 'Remaining Quantity',
    applyToWithdrawGold: 'Apply to Withdraw Gold',
    enterVgtTransactionAmount: 'Enter VGT transaction amount',
    enterVgtAmountToWithdraw: 'Enter VGT amount to withdraw',
    uploadTransactionCertificate: 'Upload Transaction Certificate',
    transactionNote: 'Note: Please ensure sufficient transaction amount. All transactions will be processed according to VGAU...',
    apply: 'Apply',
    notConnected: 'Not Connected',
    detectingNetwork: 'Detecting Network...',
    networks: {
      '1': 'Ethereum Mainnet',
      '5': 'Goerli Testnet',
      '10': 'Optimism',
      '137': 'Polygon',
      '42161': 'Arbitrum One',
      '42170': 'Arbitrum Nova',
      '56': 'BSC Mainnet',
      '97': 'BSC Testnet',
      '43114': 'Avalanche C-Chain',
      '250': 'Fantom Opera',
      '8453': 'Base',
      '7777777': 'Zora'
    },
    errors: {
      kycRequired: 'Please complete KYC verification before continuing with the exchange',
      exchangeFailed: 'Exchange transaction failed. Please check your network connection and try again.',
      insufficientVgau: 'Insufficient VGAU balance. Please check your balance.',
      insufficientUsdt: 'Insufficient USDT balance. Please check your balance.',
      allowanceRequired: 'Please approve the token first, then try again.',
      networkError: 'Network connection error. Please check your network connection.',
      contractPaused: 'Contract service is paused. Please try again later.',
      userRejected: 'Transaction rejected by user. Please try again.',
      insufficientGas: 'Insufficient gas fee. Please increase gas fee and try again.'
    }
  },
  
  // Footer
  footer: {
    description: 'Smart Contract-Powered Digitization, Tokenization & Global Circulation of Gold Assets',
    copyright: '版权所有版权 © 2024 GOLD Pegout. All rights reserved.',
    aboutUs: 'About Us',
    transparency: 'Transparency',
    reviewAndCustody: 'Review and Custody Institution',
    legalTerms: 'Legal Terms',
    reportReserve: 'Report Reserve',
    whitepaper: 'Whitepaper',
    relatedDocuments: 'Related Documents',
    contactUs: 'Contact Us',
    mediaAssets: 'Media Assets'
  },
  
  // Modal
  modal: {
    disconnectWallet: 'Disconnect Wallet',
    disconnectConfirm: 'Are you sure you want to disconnect the current wallet?',
    cancel: 'Cancel',
    confirm: 'Confirm'
  },
  
  // KYC
  kyc: {
    title: 'Identity Verification',
    personalInfo: 'Personal Information',
    identityProof: 'Identity Proof',
    addressProof: 'Address Proof',
    declaration: 'Declaration',
    uploadDocument: 'Upload Document',
    documentType: 'Document Type',
    documentNumber: 'Document Number',
    fullName: 'Full Name',
    dateOfBirth: 'Date of Birth',
    nationality: 'Nationality',
    address: 'Address',
    city: 'City',
    country: 'Country',
    postalCode: 'Postal Code',
    phoneNumber: 'Phone Number',
    agreeTerms: 'I agree to the terms and conditions',
    submitForReview: 'Submit for Review',
    underReview: 'Under Review',
    approved: 'Approved',
    rejected: 'Rejected'
  },
  
  // Wallet
  wallet: {
    connect: 'Connect Wallet',
    disconnect: 'Disconnect Wallet',
    address: 'Wallet Address',
    balance: 'Balance',
    send: 'Send',
    receive: 'Receive',
    transaction: 'Transaction',
    gasFee: 'Gas Fee',
    network: 'Network',
    switchNetwork: 'Switch Network'
  },
  
  // Error messages
  errors: {
    networkError: 'Network Error',
    invalidEmail: 'Invalid email format',
    passwordTooShort: 'Password too short',
    passwordsNotMatch: 'Passwords do not match',
    required: 'This field is required',
    invalidFormat: 'Invalid format',
    fileTooLarge: 'File too large',
    unsupportedFileType: 'Unsupported file type'
  },

  // Account Settings
  accountSettings: {
    pageTitle: 'Account Settings',
    tabs: {
      account: 'Account',
      password: 'Change Password',
      wallet: 'Bind Wallet',
      totp: 'TOTP Authentication'
    },
    account: {
      name: 'Name',
      nickname: 'User Nickname',
      email: 'Email',
      boundWalletAddress: 'Bound Wallet Address',
      referrer: 'Inviter',
      kycVerification: 'KYC Verification',
      namePlaceholder: 'Username',
      nicknamePlaceholder: 'Enter user nickname',
      emailPlaceholder: 'email@example.com',
      walletPlaceholder: '0x...',
      noWalletBound: 'No wallet bound',
      referrerPlaceholder: 'Fill in invitation code',
      referrerBoundPlaceholder: 'Inviter already bound',
      savedSuccessfully: 'Saved successfully',
      bound: 'Bound',
      referrerInfo: 'Fill in invitation code to help your friend complete the invitation task.',
      referrerBoundInfo: 'Inviter has been bound successfully. This binding is permanent and cannot be changed.',
      kycStatus: {
        unverified: 'Unverified',
        pending: 'Under review',
        approved: 'Approved'
      },
      verifyNow: 'Verify Now'
    },
    password: {
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      currentPasswordPlaceholder: 'Enter current password',
      newPasswordPlaceholder: 'Enter new password',
      confirmPasswordPlaceholder: 'Confirm new password',
      changePassword: 'Change Password',
      saving: 'Saving...',
      passwordChangedSuccessfully: 'Password changed successfully!',
      currentPasswordRequired: 'Current password is required',
      newPasswordRequired: 'New password is required',
      newPasswordMinLength: 'New password must be at least 6 characters',
      confirmPasswordRequired: 'Please confirm your new password',
      passwordsDoNotMatch: 'Passwords do not match',
      currentPasswordIncorrect: 'Current password is incorrect',
      notAuthorized: 'You are not authorized to perform this action',
      serverError: 'Server error. Please try again later',
      networkError: 'Network error. Please check your connection and try again',
      unexpectedError: 'An unexpected error occurred. Please try again'
    },
    wallet: {
      currentWalletAddress: 'Current Wallet Address',
      noWalletBound: 'No wallet bound yet',
      bindWallet: 'Bind Wallet',
      binding: 'Binding...',
      bound: 'Bound',
      walletBoundSuccessfully: 'Wallet bound successfully! This binding is permanent and cannot be changed.',
      bindWalletInfo: 'Bind your wallet to enable secure transactions and manage your VGAU tokens.',
      bindWalletInfo2: 'The binding process includes 2FA verification and wallet signature confirmation.',
      walletBoundInfo: 'Wallet is bound and cannot be changed.',
      walletAlreadyBound: 'Wallet is already bound to this account. Wallet binding is permanent and cannot be changed.',
      metamaskNotInstalled: 'MetaMask not detected. Please install MetaMask extension',
      noAccountsFound: 'No accounts found. Please unlock your wallet and try again',
      walletConnectionCancelled: 'Wallet connection was cancelled. Please try again',
      walletConnectionTimeout: 'Wallet connection timeout. Please try again',
      walletAlreadyBoundToAnother: 'Wallet is already bound to another account',
      invalidSignature: 'Invalid signature or challenge expired',
      serverError: 'Server error. Please try again later',
      networkError: 'Network error. Please check your connection and try again',
      unexpectedError: 'An unexpected error occurred. Please try again'
    },
    totp: {
      twoFactorAuthentication: 'Two-Factor Authentication',
      totpAuthenticationApp: 'TOTP Authentication App',
      add: 'Add',
      remove: 'Remove',
      instructions: 'You can use a third-party TOTP authentication application to scan the QR code below. After successful scanning, a one-time password (token) will be generated, which can be used as the second factor for identity verification during login.',
      commonApps: 'Common TOTP authentication applications include: 1Password, Authy, Microsoft Authenticator, etc.',
      scanQRCode: 'Please use a TOTP authentication application to scan the QR code below:',
      qrCodePlaceholder: 'QR Code will be generated here',
      totpSecretKey: 'TOTP Secret Key:',
      totpSecretPlaceholder: 'TOTP secret key will be displayed here',
      copy: 'Copy',
      oneTimePasswordVerification: 'One-time password (token) verification',
      enterVerificationCode: 'Please enter the 6-digit number obtained from the TOTP application for verification',
      save: 'Save',
      cancel: 'Cancel',
      totpEnabledSuccessfully: 'TOTP authentication enabled successfully!',
      totpDisabledSuccessfully: 'TOTP authentication disabled successfully!',
      totpRemovedSuccessfully: 'TOTP authentication removed successfully!',
      verificationCodeRequired: 'Verification code is required',
      invalidVerificationCode: 'Please enter a valid 6-digit code',
      invalidCode: 'Invalid verification code',
      totpNotFound: 'TOTP configuration not found, please restart the setup process',
      totpAlreadyEnabled: 'TOTP is already enabled, no need to repeat the operation',
      totpNotConfigured: 'TOTP configuration not found, may have been unbound',
      totpAlreadyEnabled2: 'You have already enabled TOTP authentication, no need to set it up again',
      serverError: 'Server error, please try again later',
      networkError: 'Network error, please check your connection and try again',
      unexpectedError: 'An unexpected error occurred while getting TOTP settings',
      totpSecretCopied: 'TOTP secret key copied to clipboard!',
      failedToCopy: 'Failed to copy TOTP secret key'
    }
  }
  ,

  // KYC Verification page
  kycVerification: {
    navTitle: 'KYC Proof',
    userName: 'User name',
    steps: {
      declaration: 'KYC Declaration',
      nameChat: 'Personal Data',
      identityProof: 'Identity Proof',
      address: 'Address'
    },
    contact: {
      tip: 'If you have any other questions regarding the verification process, please contact us at xxxxx@DAO.com',
      link: 'Contact Us'
    },
    progress: {
      title: 'Verification'
    },
    declaration: {
      title: 'KYC Identity Verification Declaration',
      intro: 'Dear user, thank you for using our platform. Before you continue to use our services, please carefully read the following KYC declaration to ensure your personal information meets the platform\'s requirements.',
      requirementsTitle: 'Customer Identity Verification Requirements',
      requirementsDesc: 'To ensure platform compliance and protect user security, we require all users to complete KYC identity verification before conducting transactions. The information you provide will only be used for identity verification and risk management, and will not be used for other purposes.',
      documentsTitle: 'Required Documents and Information',
      documentsTip: 'You need to submit the following documents:',
      doc1: 'Valid identity documents (e.g., passport, ID card, driver\'s license, etc.)',
      doc2: 'Address proof (e.g., bank statements, utility bills, rental contracts, etc.)',
      doc3: 'Personal photo (for comparison verification with submitted identity documents)',
      privacyTitle: 'Privacy and Data Protection',
      privacyDesc: 'All information you provide will be kept strictly confidential and processed according to our Privacy Policy. The platform commits not to disclose your personal information to any unauthorized third parties.'
    },
    process: {
      title: 'KYC Review Process',
      desc: 'After submitting documents, the platform will review them as soon as possible. Review time may vary depending on the types and quantity of documents provided. We will notify you of the review results via email or platform message once the review is completed.',
      failureTitle: 'Consequences of KYC Verification Failure or Non-compliance',
      failureDesc: 'If your KYC verification is not approved, you will be unable to continue using certain platform functions. We may require you to provide additional information or documents to complete verification. If you fail to pass verification, you may not be able to recharge, withdraw, or trade.'
    },
    legal: {
      title: 'Legal Declaration',
      desc1: 'You declare that all information provided is true, accurate, and complete, and you agree to the platform conducting necessary reviews according to relevant regulations and policies.',
      desc2: 'We highly value your privacy and security, and thank you for cooperating with our KYC process. If you have any questions, please feel free to contact our customer service team at any time.'
    },
    personalInfo: {
      title: 'Personal Information',
      namePlaceholder: 'Name',
      dobPlaceholder: 'Date of Birth (YYYY-MM-DD)',
      nationalityPlaceholder: 'Nationality',
      searchNationality: 'Search nationality...',
      genderPlaceholder: 'Gender'
    },
    identity: {
      title: 'Complete the file upload by selecting the following two sections',
      subtitle: 'Please provide a clear image of your passport along with another type of government-issued ID',
      passport: 'Passport',
      nationalId: 'National ID Card',
      drivingLicense: 'Driving Licence',
      otherId: 'Other ID',
      documentNumber: 'Document Number',
      noteTitle: 'Please note:',
      req1: 'Carefully check the validity period',
      req2: 'The document must be government-issued',
      req3: 'The document must contain a clear facial photo',
      req4: 'Documents must be high-resolution',
      req5: 'The entire document must be fully visible, with no cropping or obstructions',
      req7: 'You need to upload both the front and back sides of your ID card'
    },
    upload: {
      maxFiles: 'Max files reached',
      attachment: 'Upload Attachment',
      uploadedAttachments: 'Uploaded Attachments',
      uploaded: 'Uploaded',
      uploadIdPhoto: 'Upload ID photo',
      handheldTitle: 'Handheld ID photo',
      uploadBusinessLicense: 'Upload business license',
      businessLicenseTitle: 'Business license'
    },
    address: {
      country: 'Country',
      searchCountry: 'Search country...',
      province: 'Province',
      city: 'City/Town',
      street: 'Street Name',
      postalCode: 'Postal Code'
    },
    proof: {
      title: 'Proof of Residence',
      desc: 'Acceptable proof of residence includes utility bills, government correspondence, tax statements, and bank statements (with bank information not exceeding 90 days).'
    },
    businessLicense: {
      title: 'Business License'
    },
    actions: {
      readAndAgree: 'Read and agreed',
      submitting: 'Submitting...'
    },
    modal: {
      successTitle: 'Submitted successfully. Under review...',
      successDesc: 'The review will be completed within 7 business days',
      returnToSettings: 'Return to Settings'
    },
    errors: {
      nameRequired: 'Please enter your name',
      dobRequired: 'Please enter your date of birth',
      invalidDobFormat: 'Please enter a valid date of birth (YYYY-MM-DD)',
      nationalityRequired: 'Please select your nationality',
      genderRequired: 'Please select your gender',
      addressRequired: 'Please fill in all required address fields',
      documentPhotoRequired: 'Please upload at least one document photo',
      handheldPhotoRequired: 'Please upload a handheld ID photo',
      addressProofRequired: 'Please upload a proof of residence document',
      submitFailed: 'Submission failed. Please try again',
      filesExpired: 'Files have expired. Please re-upload all files and submit again'
    }
  }
  ,

  // Two-factor modal
  twofa: {
    title: {
      select: 'Choose a verification method',
      email: 'Email verification',
      totp: '2FA - TOTP verification',
      default: 'Verification'
    },
    option: {
      email: 'Email verification',
      totp: '2FA - TOTP verification'
    },
    status: {
      verified: '✓ Verified',
      totpEnabled: '✓ TOTP enabled',
      totpDisabled: '⚠ TOTP not enabled',
      completed: 'Completed'
    },
    email: {
      label: 'Email verification code',
      placeholder: 'Please enter the email verification code',
      get: 'Get email verification',
      sent: '✓ Sent',
      countdown: 'Resend in {s}s'
    },
    totp: {
      label: 'TOTP code',
      placeholder: 'Please enter your TOTP code'
    },
    support: {
      cantVerify: "Can't verify? Contact Support"
    },
    progress: 'Need to verify {required} method(s), remaining {remaining}',
    btn: {
      verify: 'Verify',
      confirm: 'Confirm'
    }
  }
} 
