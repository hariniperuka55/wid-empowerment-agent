import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ErrorBoundary from './components/ErrorBoundary'
import ProtectedRoute from './components/ProtectedRoute'
import ScrollToTop from './components/ScrollToTop'
import { ConfirmModal, LoadingSpinner, ToastViewport } from './components/Feedback'
import { PreferencesProvider } from './context/PreferencesContext'
import { NotificationProvider } from './context/NotificationContext'
import { AuthProvider } from './context/AuthContext'
import { AppDataProvider } from './context/AppDataContext'

const LandingPage = lazy(() => import('./pages/LandingPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const SchemesPage = lazy(() => import('./pages/SchemesPage'))
const SchemeDetailPage = lazy(() => import('./pages/SchemeDetailPage'))
const MoneyPlannerPage = lazy(() => import('./pages/MoneyPlannerPage'))
const ChecklistPage = lazy(() => import('./pages/ChecklistPage'))
const AskSakhiPage = lazy(() => import('./pages/AskSakhiPage'))
const ScamCheckerPage = lazy(() => import('./pages/ScamCheckerPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const PrivacyPage = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.PrivacyPage })))
const TermsPage = lazy(() => import('./pages/LegalPages').then(m => ({ default: m.TermsPage })))

export default function App() {
  return (
    <PreferencesProvider>
      <NotificationProvider>
        <AuthProvider>
          <AppDataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <ErrorBoundary>
                <Suspense fallback={<div className="sakhi" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}><LoadingSpinner /></div>}>
                  <Routes>
                    {/* Public routes */}
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/onboarding" element={<ProtectedRoute requireProfile={false}><OnboardingPage /></ProtectedRoute>} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                    <Route path="/terms" element={<TermsPage />} />

                    {/* Guest-accessible core tools */}
                    <Route path="/schemes" element={<SchemesPage />} />
                    <Route path="/schemes/:id" element={<SchemeDetailPage />} />
                    <Route path="/money-planner" element={<MoneyPlannerPage />} />
                    <Route path="/checklist" element={<ChecklistPage />} />
                    <Route path="/ask-sakhi" element={<AskSakhiPage />} />
                    <Route path="/scam-checker" element={<ScamCheckerPage />} />
                    <Route path="/settings" element={<SettingsPage />} />

                    {/* Authenticated personalised routes */}
                    <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

                    {/* 404 */}
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
              <ToastViewport />
              <ConfirmModal />
            </BrowserRouter>
          </AppDataProvider>
        </AuthProvider>
      </NotificationProvider>
    </PreferencesProvider>
  )
}
