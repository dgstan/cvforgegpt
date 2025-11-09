"use client"
import Image from 'next/image'
import { Template } from '@prisma/client'

interface Props {
  template: Template
  selected?: boolean
  onSelect: () => void
}

// Simple card displaying the template thumbnail and name.
export default function TemplateCard({ template, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`border rounded p-2 text-left w-full ${selected ? 'ring-2 ring-primary' : ''}`}
    >
      <div className="relative w-full h-32 mb-2 overflow-hidden rounded">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={template.thumbnail}
          alt={template.name}
          className="object-cover w-full h-full"
        />
      </div>
      <h3 className="font-medium truncate">{template.name}</h3>
      {template.premium && <span className="text-xs text-yellow-600">Premium</span>}
    </button>
  )
}