/**
 * Centralized Site & Corporate Configuration
 * ------------------------------------------
 * Update your registered UK address, domain email, company registration details,
 * and app links in this single file. Changes automatically propagate across the
 * Header, Hero, App Cards, Privacy Policies, Corporate Section, Contact Form, and Footer.
 */

export const siteConfig = {
  // Brand & Legal Entity Details (Google Play Organization Verification)
  studioName: 'Orbit Craft Apps',
  legalEntity: 'Orbit Craft Apps Limited',
  subLabel: 'by Orbit Craft Apps Limited',
  jurisdiction: 'United Kingdom',
  registeredAddress: '41 Clachnaharry Road, Inverness, IV3 8RA, United Kingdom',
  supportEmail: 'support@orbitcraftapps.com',
  websiteUrl: 'https://orbitcraftapps.com',
  copyrightYear: 2026,

  // Brand Emblem Asset (located in /public/assets/aistudio/1796087263635_0b9ea2ab.jpg)
  logoPath: './assets/aistudio/1796087263635_0b9ea2ab.jpg',

  // Top Navigation Links
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Our Apps', href: '#apps' },
    { label: 'Privacy Policies', href: '#privacy-policies' },
    { label: 'About Company', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  // 4 Native Android Applications Portfolio
  apps: [
    {
      id: 'quran-orbit',
      name: 'Quran Orbit',
      tagline: '100% Offline Holy Quran, Tafseer & Prayer Companion',
      category: 'Books & Reference',
      status: 'live',
      statusLabel: 'Live on Google Play',
      packageId: 'com.quranorbit.app',
      iconPath: './assets/aistudio/quran-read-cover_5a99cfee.jpg',
      googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.quranorbit.app',
      privacyHash: '#privacy-quran-orbit',
      description:
        'Complete 100% offline Quran app featuring authentic Indo-Pak & Uthmani scripts with full Rumuz-e-Auqaf, 7 language translations, Urdu Word-by-Word, Tafseer Ibn Kathir, Qibla Compass, Prayer Times & Adhan alerts, and a customizable Home Screen Widget.',
      highlights: [
        'Indo-Pak & Uthmani scripts with full Rumuz-e-Auqaf',
        '7 language translations, Urdu Word-by-Word & Tafseer Ibn Kathir',
        'Offline Qibla Compass, Prayer Times, Adhan alerts & Widget',
      ],
      privacyPolicy: {
        effectiveDate: 'January 1, 2026',
        lastUpdated: 'November 30, 2026',
        summary:
          'Quran Orbit is engineered as a 100% offline-first religious and educational application. We do not require user accounts, we do not track your reading habits, and we never sell or broker personal data.',
        dataSafety: [
          {
            category: 'Personal Information & Accounts',
            collected: 'None collected',
            details:
              'Quran Orbit requires zero registration, login, or account creation. Bookmarks, last-read positions, and reading preferences are stored strictly locally on your device.',
          },
          {
            category: 'Location Data (Optional)',
            collected: 'Processed on-device only',
            details:
              'Approximate or precise location is requested only if you choose automatic Prayer Time calculation and Qibla Compass calibration. Coordinates are processed locally on your device and are never transmitted to our servers.',
          },
          {
            category: 'Analytics & Advertising',
            collected: 'No data sold or shared with ad brokers',
            details:
              'Quran Orbit does not sell user data to third parties or display intrusive ad-tech trackers during Quran reading.',
          },
        ],
        permissions: [
          {
            permission: 'ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION (Optional)',
            purpose:
              'Used exclusively on-device to calculate accurate local Prayer Times and determine the Qibla bearing relative to your current coordinates.',
          },
          {
            permission: 'POST_NOTIFICATIONS & SCHEDULE_EXACT_ALARM',
            purpose:
              'Used solely to deliver timely local Adhan and daily prayer reminders configured by the user.',
          },
          {
            permission: 'FOREGROUND_SERVICE / RECEIVE_BOOT_COMPLETED',
            purpose:
              'Ensures scheduled Adhan alarms and Home Screen Widget updates remain accurate after device restarts.',
          },
        ],
        thirdPartyServices: [
          'Google Play Services (standard app distribution, updates, and crash diagnostics via Google Play Console if opted in by your device settings).',
        ],
        localFirstCommitment:
          'All Quran text, Indo-Pak and Uthmani scripts, translations, Word-by-Word data, and Tafseer Ibn Kathir are bundled or stored directly on your device for uninterrupted offline access.',
      },
    },
    {
      id: 'smart-wallet-pro',
      name: 'Smart Wallet Pro',
      tagline: 'Offline Personal & Family Document Vault & Reminder Manager',
      category: 'Productivity & Utilities',
      status: 'coming_soon',
      statusLabel: 'Coming Soon',
      packageId: 'com.orbitcraft.smartwalletpro',
      iconPath: './assets/aistudio/ic_launcher_3a7f3e7e.png',
      googlePlayUrl: null,
      privacyHash: '#privacy-smart-wallet-pro',
      description:
        'Secure personal and family document vault & smart reminder manager—store important family records, IDs, passports, certificates, and bills offline in one organized place with timely expiry and renewal alerts.',
      highlights: [
        '100% offline personal & family document vault',
        'Organize IDs, passports, certificates & household bills',
        'Automated local expiry & renewal notification alerts',
      ],
      privacyPolicy: {
        effectiveDate: 'November 30, 2026',
        lastUpdated: 'November 30, 2026',
        summary:
          'Smart Wallet Pro is built with a strict Offline-First, Zero-Cloud-Upload architecture. Your family documents, identification numbers, passports, certificates, and bills stay completely private on your own Android device and are never uploaded, sold, or shared.',
        dataSafety: [
          {
            category: 'Personal & Family Documents',
            collected: 'Stored 100% locally on device only',
            details:
              'Every document image, PDF, passport record, ID card, certificate, and bill entry you add stays exclusively inside your device’s private app storage. Orbit Craft Apps Limited has zero access to your vault contents.',
          },
          {
            category: 'Cloud Sync & External Servers',
            collected: 'None — Zero external server transmission',
            details:
              'Smart Wallet Pro does not transmit your documents, metadata, or reminder schedules to any cloud server or external API.',
          },
          {
            category: 'Data Selling or Third-Party Sharing',
            collected: 'Strictly prohibited — Never sold or shared',
            details:
              'We never sell, rent, share, or monetize any user records or document metadata with advertisers, data brokers, or third parties.',
          },
        ],
        permissions: [
          {
            permission: 'CAMERA / READ_MEDIA_IMAGES (User-Initiated Only)',
            purpose:
              'Used solely when you choose to scan a physical document or import a certificate/bill image from your gallery into your local vault.',
          },
          {
            permission: 'USE_BIOMETRIC / USE_FINGERPRINT',
            purpose:
              'Enables optional local device lock (fingerprint or face unlock) via Android BiometricPrompt to protect access to your family vault.',
          },
          {
            permission: 'POST_NOTIFICATIONS & SCHEDULE_EXACT_ALARM',
            purpose:
              'Triggers timely local expiry and renewal alerts (e.g., passport renewal, insurance, or bill due dates) entirely offline.',
          },
        ],
        thirdPartyServices: [
          'No third-party analytics SDKs, advertising networks, or external cloud storage providers are embedded in Smart Wallet Pro.',
        ],
        localFirstCommitment:
          'Strong Offline & Local-First Guarantee: All family documents stay private on your device. Deleting a document or uninstalling the application permanently removes that local data unless you explicitly create your own manual backup.',
      },
    },
    {
      id: 'purenature-sound',
      name: 'PureNature Sound',
      tagline: 'HD Calming Nature Soundscapes & Smart Sleep Timer',
      category: 'Health & Wellness',
      status: 'coming_soon',
      statusLabel: 'Coming Soon',
      packageId: 'com.orbitcraft.purenaturesound',
      iconPath: './assets/aistudio/1796138480639_1f671619.jpg',
      googlePlayUrl: null,
      privacyHash: '#privacy-purenature-sound',
      description:
        'High-definition calming nature soundscapes, ambient rain, forest, and ocean mixes with smart sleep timer and offline playback for deep focus, meditation, and peaceful sleep.',
      highlights: [
        'High-definition rain, forest & ocean ambient soundscapes',
        'Custom multi-layer sound mixing & smart sleep timer',
        '100% offline audio playback without streaming lag',
      ],
      privacyPolicy: {
        effectiveDate: 'November 30, 2026',
        lastUpdated: 'November 30, 2026',
        summary:
          'PureNature Sound provides uninterrupted offline ambient audio for sleep, meditation, and focus without tracking your listening schedule or collecting personal identifiers.',
        dataSafety: [
          {
            category: 'Personal & Account Data',
            collected: 'None collected',
            details:
              'No sign-in or personal profile is required. Saved ambient mixes, volume levels, and sleep timer presets remain strictly on your device.',
          },
          {
            category: 'Audio & Microphone Access',
            collected: 'None — Microphone is never accessed',
            details:
              'PureNature Sound only outputs pre-bundled high-definition audio tracks and never accesses your device microphone.',
          },
          {
            category: 'Tracking & Behavioral Profiling',
            collected: 'None',
            details:
              'We do not build behavioral profiles, monitor sleep schedules, or share usage data with third-party data brokers.',
          },
        ],
        permissions: [
          {
            permission: 'FOREGROUND_SERVICE & FOREGROUND_SERVICE_MEDIA_PLAYBACK',
            purpose:
              'Allows continuous, battery-efficient nature audio playback while your screen is locked or while using other applications, along with media notification controls.',
          },
          {
            permission: 'WAKE_LOCK',
            purpose:
              'Prevents the system from interrupting ambient audio playback before your configured smart sleep timer finishes.',
          },
        ],
        thirdPartyServices: [
          'Google Play Services (standard app distribution and optional system-level crash diagnostics).',
        ],
        localFirstCommitment:
          'All high-definition rain, forest, and ocean audio assets are stored locally for reliable airplane-mode and offline playback.',
      },
    },
    {
      id: 'myview',
      name: 'MyView',
      tagline: 'Personal Movie & 4K/DVD Collection Manager',
      category: 'Entertainment',
      status: 'coming_soon',
      statusLabel: 'Coming Soon',
      packageId: 'com.orbitcraft.myview',
      iconPath: './assets/aistudio/file_00000000841c824391a1a46b295912db_04aa48b4.png',
      googlePlayUrl: null,
      privacyHash: '#privacy-myview',
      description:
        'Personal movie & 4K/DVD collection manager powered by TMDB—discover HD movie posters, explore actor filmographies, watch official trailers, save favorite posters, and organize your personal shelf with 4K UHD, Blu-ray, and DVD format tags.',
      highlights: [
        'HD movie posters, actor filmographies & official trailers',
        'Personal shelf organizer with 4K UHD, Blu-ray & DVD tags',
        'Local poster saving & private collection management',
      ],
      privacyPolicy: {
        effectiveDate: 'November 30, 2026',
        lastUpdated: 'November 30, 2026',
        summary:
          'MyView helps film enthusiasts organize their physical 4K UHD, Blu-ray, and DVD collections privately on-device while fetching public movie metadata, posters, and trailer references via The Movie Database (TMDB) API.',
        dataSafety: [
          {
            category: 'Personal Movie Shelf & Favorites',
            collected: 'Stored locally on your device',
            details:
              'Your personal movie shelf, 4K UHD / Blu-ray / DVD format tags, watchlists, and saved favorite posters are stored locally on your device without requiring an account.',
          },
          {
            category: 'Search Queries & Metadata Requests',
            collected: 'Transmitted only to TMDB API to retrieve results',
            details:
              'When you search for a film, actor, or trailer, the search term is sent over encrypted HTTPS to the TMDB API strictly to return matching public film metadata and poster artwork.',
          },
          {
            category: 'Personal Identity & Financial Data',
            collected: 'None collected',
            details:
              'MyView does not collect names, email addresses, contacts, or payment details, and never sells user data.',
          },
        ],
        permissions: [
          {
            permission: 'INTERNET & ACCESS_NETWORK_STATE',
            purpose:
              'Used solely to retrieve public movie metadata, HD posters, actor filmographies, and official trailer links from TMDB.',
          },
          {
            permission: 'WRITE_EXTERNAL_STORAGE / READ_MEDIA_IMAGES (Optional)',
            purpose:
              'Used only when you explicitly choose to save a favorite HD movie poster to your device gallery.',
          },
        ],
        thirdPartyServices: [
          'The Movie Database (TMDB) API — Used for public film metadata, cast filmographies, poster artwork, and trailer references. This product uses the TMDB API but is not endorsed or certified by TMDB.',
          'YouTube / Official Trailer Links — Opening an official trailer may launch YouTube or your device browser subject to their respective privacy policies.',
        ],
        localFirstCommitment:
          'Your personal physical media catalog (4K UHD, Blu-ray, and DVD inventory) remains private on your device and is never shared publicly.',
      },
    },
  ],
};
