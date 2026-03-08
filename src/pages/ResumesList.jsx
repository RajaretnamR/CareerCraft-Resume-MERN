/**
 * List all user resumes with links to edit.
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { useResumes } from '../hooks/useResumes'
import { ResumeCard } from '../components/resume/ResumeCard'
import { Button } from '../components/ui/Button'
import { LoadingSpinner } from '../components/ui/LoadingSpinner'

export function ResumesList() {
  const { user } = useAuth()
  const { resumes, loading, error, fetchResumes } = useResumes(user?.uid)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl font-bold text-white">My Resumes</h1>
        <Link to="/dashboard/new">
          <Button>Create New</Button>
        </Link>
      </div>
      {error && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-400 text-sm flex items-center justify-between gap-4">
          <span>{error}</span>
          <Button variant="ghost" onClick={fetchResumes}>Retry</Button>
        </div>
      )}
      {loading ? (
        <LoadingSpinner />
      ) : resumes.length === 0 && !error ? (
        <p className="text-[#666]">No resumes yet. Create your first one.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map((r) => (
            <ResumeCard key={r.id} resume={r} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
