import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const TRANSLATIONS = {
  en: {
    siteTitle: 'Kanz al-Ulūm',
    siteSub: 'DIGITAL KNOWLEDGE PLATFORM',
    heroBadge: 'Modern Islamic Knowledge & Reading Platform',
    heroTitle: 'KANZ AL-ULŪM',
    heroSubtitle: 'Discover, Read, and Explore Classical & Educational Kitabs with Audio Recitations',
    heroSearchPlaceholder: 'Search by Kitab name, author, topic, or content...',
    navHome: 'Home',
    navBooks: 'All Kitabs',
    navSearch: 'Global Search',
    navAbout: 'About Platform',
    navAdminLogin: 'Sign In / Register',
    navDashboard: 'Dashboard',
    subAdminsTitle: 'Sub-Admins Management',
    subAdminsSub: 'Create, edit, and manage sub-admin accounts and platform access',
    addSubAdmin: 'Add New Sub-Admin',
    editSubAdmin: 'Edit Sub-Admin',
    deleteSubAdmin: 'Delete Sub-Admin',
    superAdminRole: 'Main Admin (Super Admin)',
    subAdminRole: 'Sub-Admin',
    userRole: 'Reader / User',
    roleLabel: 'Current Access Role',
    quickRoleSwitch: 'Quick Switch Role',
    switchLang: 'English',
    continueReading: 'Continue Reading (Recent History)',
    categoriesTitle: 'Educational Categories',
    categoriesSub: 'Explore knowledge curated across specialized Islamic sciences & literature',
    featuredBooksTitle: '📚 Featured Kitabs & Works',
    featuredBooksSub: 'Selected collection of educational books ready for reading and audio listening',
    browseAllBooks: 'Browse All Kitabs',
    recentTopicsTitle: '📌 Recently Added Topics & Lessons',
    recentTopicsSub: 'Quick access to newly published topics with text, images, and audio',
    readFullTopic: 'Read Full Topic',
    readNow: 'Explore & Read Kitab',
    chapters: 'Chapters',
    topics: 'Topics',
    author: 'Author',
    audioTrack: 'Audio Recitation',
    listenAudio: 'Listen Audio',
    uploadAudio: 'Upload Audio Track (MP3)',
    uploadCover: 'Upload Cover Image',
    searchTitle: '🔍 Global Full-Text Search',
    searchSub: 'Search across all Kitabs, chapters, topics, educational texts, and audio recitations',
    searchResultFor: 'Search results for',
    noResults: 'No matching Kitabs or topics found',
    fontSize: 'Font Size',
    sepiaMode: 'Warm Sepia Mode',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    prevTopic: 'Previous Topic',
    nextTopic: 'Next Topic',
    backToChapters: 'Back to Kitab Chapters',
    adminTitle: 'Kanz al-Ulūm Portal',
    adminLoginTitle: 'Platform Sign In & Registration',
    username: 'Username or Email',
    password: 'Password',
    loginBtn: 'Sign In',
    logout: 'Sign Out',
    totalBooks: 'Total Kitabs',
    totalChapters: 'Total Chapters',
    totalTopics: 'Total Topics',
    totalSubAdmins: 'Sub-Admins',
    images: 'Images',
    audioFiles: 'Audio Tracks',
    published: 'Published',
    drafts: 'Drafts',
    addBook: 'Add New Kitab',
    addChapter: 'Add New Chapter',
    addTopic: 'Add New Topic',
    preview: 'Preview Topic',
    saveDraft: 'Save Draft',
    publishNow: 'Publish Now'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language] = useState('en');
  const isRtl = false;
  const dir = 'ltr';

  useEffect(() => {
    localStorage.setItem('kanz_lang', 'en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  const t = (key) => {
    return TRANSLATIONS['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        isRtl,
        dir,
        t
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
