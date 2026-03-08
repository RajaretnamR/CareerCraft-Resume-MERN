/**
 * Create new resume — 4-step form, no id. Save creates in Firestore.
 */
import { ResumeForm } from '../components/resume/ResumeForm'

export function CreateResume() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white mb-6">Create New Resume</h1>
      <ResumeForm />
    </div>
  )
}
