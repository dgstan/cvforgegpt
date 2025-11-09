import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Define a small set of templates. In a real application these
  // could be much more elaborate JSON blobs describing layout and
  // typography. Here we keep them simple for demonstration.
  const templates = [
    {
      name: 'Classic Blue',
      thumbnail: 'https://picsum.photos/seed/classicblue/400/300',
      premium: false,
      themeJson: {
        background: '#ffffff',
        primary: '#1d4ed8',
        secondary: '#1e40af',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Sleek Dark',
      thumbnail: 'https://picsum.photos/seed/sleekdark/400/300',
      premium: false,
      themeJson: {
        background: '#0f172a',
        primary: '#6366f1',
        secondary: '#4f46e5',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Minimalist Gray',
      thumbnail: 'https://picsum.photos/seed/minimalistgray/400/300',
      premium: false,
      themeJson: {
        background: '#f9fafb',
        primary: '#6b7280',
        secondary: '#374151',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Professional Green',
      thumbnail: 'https://picsum.photos/seed/professionalgreen/400/300',
      premium: false,
      themeJson: {
        background: '#ecfdf5',
        primary: '#10b981',
        secondary: '#047857',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Elegant Purple',
      thumbnail: 'https://picsum.photos/seed/elegantpurple/400/300',
      premium: false,
      themeJson: {
        background: '#f5f3ff',
        primary: '#8b5cf6',
        secondary: '#7c3aed',
        fontFamily: 'Inter',
      },
    },
    // Premium templates
    {
      name: 'Gold Standard',
      thumbnail: 'https://picsum.photos/seed/goldstandard/400/300',
      premium: true,
      themeJson: {
        background: '#fefce8',
        primary: '#ca8a04',
        secondary: '#a16207',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Executive Black',
      thumbnail: 'https://picsum.photos/seed/executiveblack/400/300',
      premium: true,
      themeJson: {
        background: '#0d1117',
        primary: '#d97706',
        secondary: '#92400e',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Vibrant Coral',
      thumbnail: 'https://picsum.photos/seed/vibrantcoral/400/300',
      premium: true,
      themeJson: {
        background: '#fff1f2',
        primary: '#f43f5e',
        secondary: '#be123c',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Cool Teal',
      thumbnail: 'https://picsum.photos/seed/coolteal/400/300',
      premium: true,
      themeJson: {
        background: '#f0fdfa',
        primary: '#14b8a6',
        secondary: '#0f766e',
        fontFamily: 'Inter',
      },
    },
    {
      name: 'Regal Maroon',
      thumbnail: 'https://picsum.photos/seed/regalmaroon/400/300',
      premium: true,
      themeJson: {
        background: '#fffafa',
        primary: '#be185d',
        secondary: '#9d174d',
        fontFamily: 'Inter',
      },
    },
  ]

  for (const t of templates) {
    await prisma.template.upsert({
      where: { name: t.name },
      update: {},
      create: {
        name: t.name,
        thumbnail: t.thumbnail,
        premium: t.premium,
        themeJson: t.themeJson,
      },
    });
  }

  console.log('Seeded templates successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect())