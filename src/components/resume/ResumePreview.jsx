/**
 * Live resume preview — professional template for print/PDF.
 */
import { motion } from 'framer-motion'

export function ResumePreview({ data }) {
  const p = data?.personalInfo || {}
  const exp = data?.experience || []
  const edu = data?.education || []
  const skills = data?.skills || []

  return (
    <motion.div
      layout
      className="bg-white text-[#111] rounded-xl shadow-xl p-8 max-w-[700px] mx-auto print:shadow-none print:p-6"
    >
      <header className="border-b border-[#222] pb-4 mb-4">
        <h1 className="text-2xl font-bold font-display">{p.fullName || 'Your Name'}</h1>
        <p className="text-[#666] text-sm mt-0.5">{p.jobTitle || 'Professional Title'}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-0 text-sm text-[#444] mt-2">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.portfolio && <span>{p.portfolio}</span>}
        </div>
      </header>

      {exp.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#C8F53F] bg-[#0A0A0A] text-center py-1 px-2 rounded mb-3 inline-block">
            Experience
          </h2>
          {exp.map((job, i) => (
            <div key={i} className="mb-4">
              <div className="flex justify-between items-baseline flex-wrap gap-2">
                <h3 className="font-semibold">{job.role || 'Role'}</h3>
                <span className="text-sm text-[#666]">{job.duration || ''}</span>
              </div>
              <p className="text-sm text-[#666]">{job.company || 'Company'}</p>
              {job.description && (
                <div className="mt-1 text-sm whitespace-pre-wrap text-[#333]">{job.description}</div>
              )}
            </div>
          ))}
        </section>
      )}

      {edu.length > 0 && (
        <section className="mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#C8F53F] bg-[#0A0A0A] text-center py-1 px-2 rounded mb-3 inline-block">
            Education
          </h2>
          {edu.map((e, i) => (
            <div key={i} className="mb-2">
              <h3 className="font-semibold">{e.degree || 'Degree'}</h3>
              <p className="text-sm text-[#666]">{e.school || ''} {e.year ? ` · ${e.year}` : ''}</p>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#C8F53F] bg-[#0A0A0A] text-center py-1 px-2 rounded mb-3 inline-block">
            Skills
          </h2>
          <p className="text-sm text-[#333]">{skills.join(' · ')}</p>
        </section>
      )}
    </motion.div>
  )
}
