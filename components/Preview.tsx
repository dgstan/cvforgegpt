"use client"
import { CvFormValues } from './EditorForm'
import { Template } from '@prisma/client'

interface Props {
  data: CvFormValues
  template?: Template | null
}

export default function Preview({ data, template }: Props) {
  const theme = template?.themeJson as any | undefined
  const bg = theme?.background || '#ffffff'
  const primary = theme?.primary || '#1d4ed8'
  const secondary = theme?.secondary || '#6b7280'
  const font = theme?.fontFamily || 'Inter'

  return (
    <div
      style={{ backgroundColor: bg, color: secondary, fontFamily: font }}
      className="p-6 border rounded shadow min-h-[80vh] overflow-auto"
    >
      <h1 style={{ color: primary }} className="text-3xl font-bold mb-2">
        {data.personal.name || 'Your Name'}
      </h1>
      <h2 className="text-xl italic mb-4">{data.personal.headline || 'Headline'}</h2>
      <p className="mb-4">{data.personal.summary || 'A short summary about yourself.'}</p>
      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-4">
          <h3 style={{ color: primary }} className="text-2xl font-semibold mb-2">
            Experience
          </h3>
          <ul className="space-y-2">
            {data.experience.map((exp, idx) => (
              <li key={idx}>
                <strong>{exp.title || 'Title'}</strong> at {exp.company || 'Company'}
                <div className="text-sm">
                  {exp.startDate || 'Start'} – {exp.endDate || 'End'}
                </div>
                <p className="text-sm">{exp.description}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-4">
          <h3 style={{ color: primary }} className="text-2xl font-semibold mb-2">
            Education
          </h3>
          <ul className="space-y-2">
            {data.education.map((edu, idx) => (
              <li key={idx}>
                <strong>{edu.degree || 'Degree'}</strong> at {edu.school || 'Institution'}
                <div className="text-sm">
                  {edu.startDate || 'Start'} – {edu.endDate || 'End'}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* Skills */}
      {data.skills.length > 0 && (
        <div>
          <h3 style={{ color: primary }} className="text-2xl font-semibold mb-2">
            Skills
          </h3>
          <ul className="flex flex-wrap gap-2">
            {data.skills.map((skill, idx) => (
              <li
                key={idx}
                className="px-2 py-1 border rounded"
                style={{ borderColor: primary, color: primary }}
              >
                {skill.name || 'Skill'}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}