"use client"
import { useFieldArray, Control, UseFormRegister } from 'react-hook-form'

export interface CvFormValues {
  personal: {
    name: string
    headline: string
    summary: string
  }
  experience: Array<{ company: string; title: string; startDate: string; endDate: string; description: string }>
  education: Array<{ school: string; degree: string; startDate: string; endDate: string }>
  skills: Array<{ name: string }>
}

interface Props {
  control: Control<CvFormValues>
  register: UseFormRegister<CvFormValues>
}

export default function EditorForm({ control, register }: Props) {
  const {
    fields: expFields,
    append: appendExp,
    remove: removeExp,
  } = useFieldArray({ control, name: 'experience' })
  const {
    fields: eduFields,
    append: appendEdu,
    remove: removeEdu,
  } = useFieldArray({ control, name: 'education' })
  const {
    fields: skillFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray({ control, name: 'skills' })

  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Personal</h2>
        <div className="space-y-2">
          <input
            placeholder="Full name"
            {...register('personal.name')}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <input
            placeholder="Headline (e.g. Software Engineer)"
            {...register('personal.headline')}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <textarea
            placeholder="Summary"
            {...register('personal.summary')}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
          />
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Experience</h2>
          <button
            type="button"
            onClick={() => appendExp({ company: '', title: '', startDate: '', endDate: '', description: '' })}
            className="px-2 py-1 rounded bg-primary text-white text-sm"
          >
            Add
          </button>
        </div>
        {expFields.map((field, idx) => (
          <div key={field.id} className="border rounded p-3 mb-2 space-y-2 dark:border-gray-600">
            <input
              placeholder="Company"
              {...register(`experience.${idx}.company` as const)}
              className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <input
              placeholder="Title"
              {...register(`experience.${idx}.title` as const)}
              className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <div className="flex gap-2">
              <input
                type="date"
                placeholder="Start"
                {...register(`experience.${idx}.startDate` as const)}
                className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
              />
              <input
                type="date"
                placeholder="End"
                {...register(`experience.${idx}.endDate` as const)}
                className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <textarea
              placeholder="Description"
              {...register(`experience.${idx}.description` as const)}
              className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <button
              type="button"
              onClick={() => removeExp(idx)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      {/* Education */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Education</h2>
          <button
            type="button"
            onClick={() => appendEdu({ school: '', degree: '', startDate: '', endDate: '' })}
            className="px-2 py-1 rounded bg-primary text-white text-sm"
          >
            Add
          </button>
        </div>
        {eduFields.map((field, idx) => (
          <div key={field.id} className="border rounded p-3 mb-2 space-y-2 dark:border-gray-600">
            <input
              placeholder="School"
              {...register(`education.${idx}.school` as const)}
              className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <input
              placeholder="Degree"
              {...register(`education.${idx}.degree` as const)}
              className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <div className="flex gap-2">
              <input
                type="date"
                placeholder="Start"
                {...register(`education.${idx}.startDate` as const)}
                className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
              />
              <input
                type="date"
                placeholder="End"
                {...register(`education.${idx}.endDate` as const)}
                className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <button
              type="button"
              onClick={() => removeEdu(idx)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Skills</h2>
          <button
            type="button"
            onClick={() => appendSkill({ name: '' })}
            className="px-2 py-1 rounded bg-primary text-white text-sm"
          >
            Add
          </button>
        </div>
        {skillFields.map((field, idx) => (
          <div key={field.id} className="flex items-center gap-2 mb-2">
            <input
              placeholder="Skill"
              {...register(`skills.${idx}.name` as const)}
              className="flex-1 border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <button
              type="button"
              onClick={() => removeSkill(idx)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </section>
    </div>
  )
}