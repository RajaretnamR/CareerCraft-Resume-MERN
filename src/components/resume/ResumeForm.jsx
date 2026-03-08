/**
 * Multi-step resume form: Personal → Experience → Education/Skills → Preview.
 * Progress bar, Groq AI per experience, save to Firestore.
 */
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Sparkles, Loader2, Download } from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { ResumePreview } from './ResumePreview'
import { useAuth } from '../../hooks/useAuth'
import { useResumes } from '../../hooks/useResumes'
import { useUserStats } from '../../hooks/useUserStats'
import { generateBulletPoints } from '../../lib/groq'

const STEPS = ['Personal Info', 'Experience', 'Education & Skills', 'Preview']

const defaultPersonal = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  portfolio: '',
}

export function ResumeForm() {
  const { user } = useAuth()
  const { getResume, createResume, saveResume } = useResumes(user?.uid)
  const { incrementDownload, incrementAiGeneration } = useUserStats(user?.uid)
  const navigate = useNavigate()
  const { id } = useParams()
  const isNew = !id

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    personalInfo: defaultPersonal,
    experience: [],
    education: [],
    skills: [],
  })
  const [loading, setLoading] = useState(false)
  const [generatingIndex, setGeneratingIndex] = useState(null)
  const [skillInput, setSkillInput] = useState('')

  const { register, handleSubmit, reset } = useForm({ defaultValues: defaultPersonal })

  // Load existing resume or init new
  useEffect(() => {
    if (!isNew && id) {
      getResume(id).then((r) => {
        if (r) {
          setFormData((d) => ({ ...d, ...r, personalInfo: r.personalInfo || defaultPersonal }))
          reset(r.personalInfo || defaultPersonal)
        }
      })
    }
  }, [id, isNew, getResume, reset])

  const addExperience = () => {
    setFormData((d) => ({
      ...d,
      experience: [...d.experience, { company: '', role: '', duration: '', description: '' }],
    }))
  }

  const updateExperience = (index, field, value) => {
    setFormData((d) => {
      const next = [...d.experience]
      next[index] = { ...next[index], [field]: value }
      return { ...d, experience: next }
    })
  }

  const removeExperience = (index) => {
    setFormData((d) => ({ ...d, experience: d.experience.filter((_, i) => i !== index) }))
  }

  const generateForExperience = async (index) => {
    const ex = formData.experience[index]
    if (!ex?.role || !ex?.company) return
    setGeneratingIndex(index)
    try {
      const bullets = await generateBulletPoints(ex.role, ex.company, ex.description)
      updateExperience(index, 'description', bullets)
      await incrementAiGeneration()
    } catch (err) {
      console.error(err)
    } finally {
      setGeneratingIndex(null)
    }
  }

  const addEducation = () => {
    setFormData((d) => ({ ...d, education: [...d.education, { school: '', degree: '', year: '' }] }))
  }

  const updateEducation = (index, field, value) => {
    setFormData((d) => {
      const next = [...d.education]
      next[index] = { ...next[index], [field]: value }
      return { ...d, education: next }
    })
  }

  const addSkill = (skill) => {
    const s = (skill ?? skillInput).trim()
    if (!s || formData.skills.includes(s)) return
    setFormData((d) => ({ ...d, skills: [...d.skills, s] }))
    setSkillInput('')
  }

  const removeSkill = (skill) => {
    setFormData((d) => ({ ...d, skills: d.skills.filter((x) => x !== skill) }))
  }

  const onStep1Submit = (data) => {
    setFormData((d) => ({ ...d, personalInfo: data }))
    setStep(2)
  }

  const saveAndExit = async () => {
    setLoading(true)
    try {
      if (isNew) {
        const newId = await createResume(formData)
        navigate(`/dashboard/resumes/${newId}/edit`)
      } else {
        await saveResume(id, formData)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const downloadPDF = () => {
    window.print()
    incrementDownload()
  }

  return (
    <div className="max-w-4xl">
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {STEPS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i + 1)}
            className={
              'shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition ' +
              (step === i + 1 ? 'bg-[#C8F53F] text-[#0A0A0A]' : 'bg-[#1A1A1A] text-[#666] hover:text-white')
            }
          >
            {i + 1}. {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.form
            key="step1"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            onSubmit={handleSubmit(onStep1Submit)}
            className="space-y-4"
          >
            {[
              { key: 'fullName', label: 'Full Name' },
              { key: 'jobTitle', label: 'Job Title' },
              { key: 'email', label: 'Email' },
              { key: 'phone', label: 'Phone' },
              { key: 'location', label: 'Location' },
              { key: 'linkedin', label: 'LinkedIn' },
              { key: 'portfolio', label: 'Portfolio' },
            ].map(({ key, label }) => (
              <Input key={key} label={label} {...register(key)} />
            ))}
            <Button type="submit">Next: Experience</Button>
          </motion.form>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-display text-lg text-white">Work Experience</h3>
              <Button type="button" variant="ghost" onClick={addExperience}>
                <Plus size={18} /> Add
              </Button>
            </div>
            {formData.experience.map((ex, i) => (
              <div key={i} className="rounded-xl border border-[#222] bg-[#1A1A1A] p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#666] text-sm">Experience {i + 1}</span>
                  <button type="button" onClick={() => removeExperience(i)} className="text-red-400 hover:text-red-300">
                    <Trash2 size={16} />
                  </button>
                </div>
                <Input
                  label="Company"
                  value={ex.company}
                  onChange={(e) => updateExperience(i, 'company', e.target.value)}
                />
                <Input
                  label="Role"
                  value={ex.role}
                  onChange={(e) => updateExperience(i, 'role', e.target.value)}
                />
                <Input
                  label="Duration"
                  value={ex.duration}
                  onChange={(e) => updateExperience(i, 'duration', e.target.value)}
                  placeholder="e.g. 2020 – 2023"
                />
                <div>
                  <label className="mb-1.5 block text-sm text-[#666]">Description / Bullets</label>
                  <textarea
                    className="w-full rounded-xl border border-[#222] bg-[#111] px-4 py-3 text-white min-h-[100px]"
                    value={ex.description}
                    onChange={(e) => updateExperience(i, 'description', e.target.value)}
                    placeholder="Paste or generate with AI"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="mt-2"
                    onClick={() => generateForExperience(i)}
                    disabled={generatingIndex === i}
                  >
                    {generatingIndex === i ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    {' '}Generate with AI
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
              <Button type="button" onClick={() => setStep(3)}>Next: Education & Skills</Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display text-lg text-white mb-3">Education</h3>
              <Button type="button" variant="ghost" onClick={addEducation} className="mb-3">
                <Plus size={18} /> Add education
              </Button>
              {formData.education.map((e, i) => (
                <div key={i} className="flex gap-2 mb-2 flex-wrap">
                  <Input placeholder="School" value={e.school} onChange={(ev) => updateEducation(i, 'school', ev.target.value)} className="flex-1 min-w-[120px]" />
                  <Input placeholder="Degree" value={e.degree} onChange={(ev) => updateEducation(i, 'degree', ev.target.value)} className="flex-1 min-w-[120px]" />
                  <Input placeholder="Year" value={e.year} onChange={(ev) => updateEducation(i, 'year', ev.target.value)} className="w-24" />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-sm text-[#666] mb-2">Skills (add then press Enter)</label>
              <input
                type="text"
                className="w-full rounded-xl border border-[#222] bg-[#111] px-4 py-3 text-white"
                placeholder="e.g. React, Node.js"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.skills.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1 rounded-lg bg-[#C8F53F]/10 text-[#C8F53F] px-3 py-1 text-sm">
                    {s}
                    <button type="button" onClick={() => removeSkill(s)} className="hover:text-white">×</button>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => setStep(2)}>Back</Button>
              <Button type="button" onClick={() => setStep(4)}>Next: Preview</Button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 20, opacity: 0 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="resume-preview-wrap">
              <ResumePreview data={formData} />
              <div className="mt-4 flex gap-3 print:hidden">
                <Button onClick={downloadPDF}>
                  <Download size={18} /> Download PDF
                </Button>
                <Button variant="ghost" onClick={saveAndExit} disabled={loading}>
                  {loading ? <Loader2 className="animate-spin" /> : 'Save'}
                </Button>
              </div>
            </div>
            <div className="print:hidden">
              <Button variant="ghost" onClick={() => setStep(3)}>Back to edit</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
