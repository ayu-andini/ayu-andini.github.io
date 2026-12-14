const qaRepo = 'https://github.com/ayu-andini/qa-manual-testing-portfolio-1'

const devProjects = [
  {
    title: 'Splitsy',
    subtitle: 'Bill-splitting web app',
    description:
      'Upload a receipt and the Google Gemini API extracts the items, or enter them by hand. Bills split equally or per item, and results can be shared to WhatsApp or copied.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ayu-andini/split-bill-splitsy' },
      { label: 'Live demo', href: 'https://split-bill-splitsy.vercel.app/' },
    ],
  },
  {
    title: 'Rosezzty',
    subtitle: 'Pre-order online shop, academic project',
    description:
      'I designed the MySQL schema, built the Express.js REST API and the Vue.js frontend, and tested the login and order-tracking endpoints in Postman before integration.',
    tech: ['Vue.js', 'Express.js', 'MySQL', 'Postman'],
    links: [
      { label: 'Frontend', href: 'https://github.com/ayu-andini/rosezetty-frontend' },
      { label: 'Backend', href: 'https://github.com/ayu-andini/rosezetty-backend' },
    ],
  },
  {
    title: 'Siera',
    subtitle: 'Wedding organizer booking site, academic project',
    description: 'Booking system with reservation management and data processing, built on Laravel and MySQL.',
    tech: ['Laravel', 'Tailwind CSS', 'MySQL', 'Postman'],
    links: [{ label: 'GitHub', href: 'https://github.com/ayu-andini/sierawo-laravel' }],
  },
]

const linkClass =
  'inline-flex items-center px-4 py-3 rounded-lg text-sm font-medium bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-gray-200 hover:underline active:scale-95 transition'

export default function Projects() {
  return (
    <section id="projects" className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-10 text-center text-gray-900 dark:text-white">
            Featured <span className="text-primary">projects</span>
          </h2>

          <article className="reveal rounded-2xl border-2 border-primary/40 bg-white dark:bg-gray-800 p-6 md:p-10">
            <p className="text-sm font-semibold text-primary mb-2">QA project</p>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">QA Manual Testing Portfolio</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Nusacodes QA Engineer Bootcamp final project, Oct – Nov 2026</p>
            <p className="text-gray-700 dark:text-gray-300 mb-6 max-w-3xl">
              Manual testing case study on four public practice applications: OrangeHRM and SauceDemo (web),
              Fly Notes (Android), and JSONPlaceholder (REST API). The repository holds the test plan, test cases,
              bug reports with screenshots, and a test summary report.
            </p>

            <ul className="list-disc pl-5 space-y-2 marker:text-primary text-gray-700 dark:text-gray-300 mb-6 max-w-3xl">
              <li>22 UI test cases (17 web, 5 mobile) with positive and negative cases: 21 passed, 1 failed.</li>
              <li>4 CRUD requests tested in Postman, all returning the expected status code and response.</li>
              <li>
                3 bugs reported: SauceDemo product sorting does nothing, typing in the checkout Last Name field
                overwrites First Name (High severity), and Fly Notes saves an empty note.
              </li>
            </ul>

            <ul className="flex flex-wrap gap-2 mb-6">
              {['Manual testing', 'Test cases', 'Bug reports', 'Postman', 'Google Sheets', 'Android'].map((tag) => (
                <li key={tag} className="px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-xs font-medium text-gray-900 dark:text-white">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <a
                href={qaRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary rounded-full text-white dark:text-gray-900 font-medium hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition"
              >
                View repository
              </a>
              <a
                href={`${qaRepo}/blob/main/docs/test-summary-report.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-primary rounded-full text-primary font-medium hover:bg-primary hover:text-white dark:hover:text-gray-900 active:scale-95 transition"
              >
                Read the test summary
              </a>
            </div>
          </article>

          <h3 className="reveal text-2xl font-bold text-gray-900 dark:text-white mt-16 mb-2">Development projects</h3>
          <p className="reveal text-gray-700 dark:text-gray-300 mb-6">Web applications I built before moving into QA.</p>

          <div className="grid gap-6 lg:grid-cols-3">
            {devProjects.map((project, i) => (
              <article key={project.title} style={{ transitionDelay: `${i * 120}ms` }} className="reveal flex flex-col rounded-xl bg-white dark:bg-gray-800 p-6">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{project.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{project.subtitle}</p>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                <ul className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((tech) => (
                    <li key={tech} className="px-3 py-1 rounded-full border border-gray-300 dark:border-white/20 text-xs text-gray-700 dark:text-gray-300">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.label}
                      <span className="sr-only">: {project.title}</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="reveal text-center mt-10">
            <a
              href="https://github.com/ayu-andini"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3 text-primary font-medium underline underline-offset-4 hover:no-underline"
            >
              All repositories on GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
