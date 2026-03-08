/**
 * Edit existing resume by id — loads from Firestore and renders form.
 */
import { ResumeForm } from '../components/resume/ResumeForm'

export function EditResume() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-white mb-6">Edit Resume</h1>
      <ResumeForm />
    </div>
  )
}
