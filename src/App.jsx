import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { CursorGlow } from './components/CursorGlow'
import { Landing } from './pages/Landing'
import { Auth } from './pages/Auth'
import { DashboardLayout, DashboardHome } from './pages/Dashboard'
import { CreateResume } from './pages/CreateResume'
import { EditResume } from './pages/EditResume'
import { ResumesList } from './pages/ResumesList'
import { Profile } from './pages/Profile'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Grain overlay + cursor glow — luxury feel */}
        <div className="grain" aria-hidden="true" />
        <CursorGlow />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Auth />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="resumes" element={<ResumesList />} />
            <Route path="new" element={<CreateResume />} />
            <Route path="resumes/:id/edit" element={<EditResume />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
