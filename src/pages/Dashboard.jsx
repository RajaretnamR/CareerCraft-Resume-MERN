/**
 * Dashboard layout and home — sidebar + welcome, stats, recent resumes.
 */
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, Download, Sparkles, Plus } from 'lucide-react'
import { Sidebar } from '../components/layout/Sidebar'
import { ResumeCard } from '../components/resume/ResumeCard'
import { useAuth } from '../hooks/useAuth'
import { useResumes } from '../hooks/useResumes'
import { useUserStats } from '../hooks/useUserStats'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">
      <Sidebar />
      <main className="flex-1 md:ml-[240px] ml-0 pt-16 md:pt-0 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  )
}

export function DashboardHome() {
  const { user } = useAuth()
  const { resumes, loading } = useResumes(user?.uid)
  const { stats: userStats } = useUserStats(user?.uid)
  const name = user?.displayName || user?.email?.split('@')[0] || 'there'

  const stats = [
    { label: 'Total Resumes', value: resumes.length, icon: FileText },
    { label: 'Downloads', value: userStats.downloadCount, icon: Download },
    { label: 'AI Generations', value: userStats.aiGenerationCount, icon: Sparkles },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="font-display text-3xl font-bold text-white">
        Welcome back, {name}
      </h1>
      <p className="text-[#666] mt-1">Manage and create your resumes.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} hover={false} className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#C8F53F]/10 flex items-center justify-center text-[#C8F53F]">
              <Icon size={20} />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-white">{value}</p>
              <p className="text-sm text-[#666]">{label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-white">Recent Resumes</h2>
          <Link to="/dashboard/new">
            <Button>Create New</Button>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : resumes.length === 0 ? (
          <Link to="/dashboard/new">
            <Card hover className="border-2 border-dashed border-[#C8F53F]/50 flex flex-col items-center justify-center py-12 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#C8F53F]/10 flex items-center justify-center text-[#C8F53F] mb-4">
                <Plus size={28} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">Create your first resume</h3>
              <p className="text-[#666] text-sm mt-1">AI will help you write bullet points.</p>
            </Card>
          </Link>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resumes.slice(0, 6).map((r) => (
              <ResumeCard key={r.id} resume={r} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
