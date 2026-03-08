/**
 * Card for a single resume in the dashboard list.
 */
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { Card } from '../ui/Card'

export function ResumeCard({ resume }) {
  const title = resume.title || 'Untitled Resume'
  const updated = resume.updatedAt
    ? new Date(resume.updatedAt).toLocaleDateString()
    : '—'

  return (
    <Link to={`/dashboard/resumes/${resume.id}/edit`}>
      <Card hover className="cursor-pointer h-full">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#C8F53F]/10 flex items-center justify-center text-[#C8F53F] shrink-0">
            <FileText size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display font-semibold text-white truncate">{title}</h3>
            <p className="text-sm text-[#666] mt-0.5">Updated {updated}</p>
          </div>
        </div>
      </Card>
    </Link>
  )
}
