import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { RtlProvider } from './theme/RtlProvider';
import { getKanzTheme } from './theme/muiTheme';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { ReadingSettingsProvider, useReadingSettings } from './context/ReadingSettingsContext';
import { NotificationProvider } from './context/NotificationContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { initializeLocalStorage } from './utils/localStorage';

// Layouts
import { MainLayout } from './layouts/MainLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { BooksPage } from './pages/public/BooksPage';
import { BookDetailPage } from './pages/public/BookDetailPage';
import { TopicReadingPage } from './pages/public/TopicReadingPage';
import { SearchPage } from './pages/public/SearchPage';
import { AboutPage } from './pages/public/AboutPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { SubAdminsAdminPage } from './pages/admin/SubAdminsAdminPage';
import { BooksAdminPage } from './pages/admin/BooksAdminPage';
import { BookEditPage } from './pages/admin/BookEditPage';
import { ChaptersAdminPage } from './pages/admin/ChaptersAdminPage';
import { ChapterEditPage } from './pages/admin/ChapterEditPage';
import { TopicsAdminPage } from './pages/admin/TopicsAdminPage';
import { TopicEditorPage } from './pages/admin/TopicEditorPage';
import { MediaAdminPage } from './pages/admin/MediaAdminPage';
import { SettingsAdminPage } from './pages/admin/SettingsAdminPage';

const AppContent = () => {
  const { readingMode } = useReadingSettings();
  const { language } = useLanguage();
  const theme = getKanzTheme(readingMode, language);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Public Routes with Main Layout */}
          <Route
            path="/"
            element={
              <MainLayout>
                <HomePage />
              </MainLayout>
            }
          />
          <Route
            path="/books"
            element={
              <MainLayout>
                <BooksPage />
              </MainLayout>
            }
          />
          <Route
            path="/books/:bookId"
            element={
              <MainLayout>
                <BookDetailPage />
              </MainLayout>
            }
          />
          <Route
            path="/topics/:topicId"
            element={
              <MainLayout>
                <TopicReadingPage />
              </MainLayout>
            }
          />
          <Route
            path="/search"
            element={
              <MainLayout>
                <SearchPage />
              </MainLayout>
            }
          />
          <Route
            path="/about"
            element={
              <MainLayout>
                <AboutPage />
              </MainLayout>
            }
          />

          {/* Admin Authentication Screen */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin Routes with Admin Layout */}
          <Route
            path="/admin"
            element={
              <AdminLayout>
                <DashboardPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <AdminLayout>
                <DashboardPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/subadmins"
            element={
              <AdminLayout>
                <SubAdminsAdminPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/books"
            element={
              <AdminLayout>
                <BooksAdminPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/books/new"
            element={
              <AdminLayout>
                <BookEditPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/books/edit/:bookId"
            element={
              <AdminLayout>
                <BookEditPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/chapters"
            element={
              <AdminLayout>
                <ChaptersAdminPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/chapters/new"
            element={
              <AdminLayout>
                <ChapterEditPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/chapters/edit/:chapterId"
            element={
              <AdminLayout>
                <ChapterEditPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/topics"
            element={
              <AdminLayout>
                <TopicsAdminPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/topics/new"
            element={
              <AdminLayout>
                <TopicEditorPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/topics/edit/:topicId"
            element={
              <AdminLayout>
                <TopicEditorPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/media"
            element={
              <AdminLayout>
                <MediaAdminPage />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <AdminLayout>
                <SettingsAdminPage />
              </AdminLayout>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default function App() {
  useEffect(() => {
    initializeLocalStorage();
  }, []);

  return (
    <LanguageProvider>
      <RtlProvider>
        <NotificationProvider>
          <AuthProvider>
            <ReadingSettingsProvider>
              <AppContent />
            </ReadingSettingsProvider>
          </AuthProvider>
        </NotificationProvider>
      </RtlProvider>
    </LanguageProvider>
  );
}
