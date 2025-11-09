"use client"
import { useEffect, useState, useCallback, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import EditorForm, { CvFormValues } from './EditorForm'
import TemplateCard from './TemplateCard'
import Preview from './Preview'
import { Template } from '@prisma/client'
import Cookies from 'js-cookie'

// Define a schema to validate the CV data. This mirrors CvFormValues structure.
const cvSchema: z.ZodType<CvFormValues> = z.object({
  personal: z.object({
    name: z.string().default(''),
    headline: z.string().default(''),
    summary: z.string().default(''),
  }),
  experience: z
    .array(
      z.object({
        company: z.string().default(''),
        title: z.string().default(''),
        startDate: z.string().default(''),
        endDate: z.string().default(''),
        description: z.string().default(''),
      })
    )
    .default([]),
  education: z
    .array(
      z.object({
        school: z.string().default(''),
        degree: z.string().default(''),
        startDate: z.string().default(''),
        endDate: z.string().default(''),
      })
    )
    .default([]),
  skills: z.array(z.object({ name: z.string().default('') })).default([]),
})

export default function BuildClient() {
  const {
    control,
    register,
    watch,
    reset,
    formState: { isDirty },
  } = useForm<CvFormValues>({ resolver: zodResolver(cvSchema), defaultValues: cvSchema.parse({}) })
  const [templates, setTemplates] = useState<Template[]>([])
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [loadingTemplates, setLoadingTemplates] = useState(true)
  const saveTimeout = useRef<NodeJS.Timeout | null>(null)

  // Fetch templates on mount
  useEffect(() => {
    const fetchTemplates = async () => {
      setLoadingTemplates(true)
      try {
        const res = await fetch('/api/templates?limit=12')
        const json = await res.json()
        setTemplates(json.templates)
      } catch (err) {
        console.error(err)
      } finally {
        setLoadingTemplates(false)
      }
    }
    fetchTemplates()
  }, [])

  // Load saved draft on mount
  useEffect(() => {
    const loadDraft = async () => {
      try {
        const res = await fetch('/api/draft/save')
        const json = await res.json()
        if (json?.data) {
          reset(json.data)
        }
      } catch (err) {
        console.error(err)
      }
    }
    loadDraft()
  }, [reset])

  // Autosave when form data changes
  const values = watch()
  useEffect(() => {
    if (!isDirty) return
    if (saveTimeout.current) clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(() => {
      fetch('/api/draft/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: values }),
      }).catch((err) => console.error(err))
    }, 800)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])

  // Handle PDF export: simple fallback using window.print
  const handleExportPDF = () => {
    window.print()
  }

  // Handle LinkedIn import: call stub
  const handleImportLinkedIn = async () => {
    const res = await fetch('/api/linkedin')
    if (!res.ok) {
      alert('LinkedIn import is not implemented yet.')
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Left column: form and template picker */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Build your CV</h1>
          <div className="flex gap-2">
            <button
              onClick={handleImportLinkedIn}
              type="button"
              className="px-3 py-2 rounded bg-blue-500 text-white text-sm"
            >
              Import from LinkedIn
            </button>
            <button
              onClick={handleExportPDF}
              type="button"
              className="px-3 py-2 rounded bg-green-500 text-white text-sm"
            >
              Export PDF
            </button>
          </div>
        </div>
        {/* Template Gallery */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Templates</h2>
          {loadingTemplates ? (
            <p>Loading templates...</p>
          ) : (
            <div className="grid grid-cols-2 gap-4 max-h-64 overflow-y-auto pr-2">
              {templates.map((t) => (
                <TemplateCard
                  key={t.id}
                  template={t}
                  selected={selectedTemplate?.id === t.id}
                  onSelect={() => setSelectedTemplate(t)}
                />
              ))}
            </div>
          )}
        </div>
        {/* Editor Form */}
        <EditorForm control={control} register={register} />
      </div>
      {/* Right column: preview */}
      <div className="sticky top-4">
        <Preview data={values} template={selectedTemplate} />
      </div>
    </div>
  )
}