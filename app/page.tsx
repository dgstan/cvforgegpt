export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl font-extrabold">Craft Your CV Effortlessly</h1>
      <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        CVForge helps you build beautiful, professional CVs in minutes. Choose a template,
        fill in your details and export to PDF—all from within your browser.
      </p>
      <a
        href="/build"
        className="inline-block px-6 py-3 rounded bg-primary text-white hover:bg-primary-dark transition"
      >
        Get Started
      </a>
    </div>
  )
}