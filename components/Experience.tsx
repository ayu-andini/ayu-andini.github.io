const experiences = [
  {
    title: 'Project Coordinator (QA/UAT & QC)',
    company: 'PT Akusara Gautama Solution',
    period: 'Jul 2026 – Present',
    description: 'Hands-on UAT and quality control for two government web applications.',
    achievements: [
      'SIKN-JIKN for the National Archives of the Republic of Indonesia (ANRI): wrote 73 UAT test steps from the BRD for 11 modules, all accepted by the client.',
      'SIKN-JIKN: ran functional and integration testing in production (22 test cases, 6 integration flows) and escalated security findings to the developers.',
      'SIAPMUTU Gen II for the Ministry of Marine Affairs and Fisheries (KKP): designed and ran 130 UAT scenarios across 3 certification modules, with a 100% pass rate at handover.',
      'SIAPMUTU: tested end-to-end flows for 6+ user roles with test data I prepared, logged 80+ defects with annotated screenshots and priority levels, and re-tested every fix with the developers before closing it.',
      'Applied a 4-stage quality gate on SIKN-JIKN (developer test, internal QC, user review, production re-check) and verified helpdesk fixes in production: 37 tickets resolved during the contract.',
      'Wrote UAT documents, user manuals, meeting minutes, and weekly and monthly reports presented to client leadership.',
      'Used Claude and small Python/JS scripts to speed up reporting and screenshot annotation, and checked every number by hand before it reached the client.',
    ],
    tags: ['UAT', 'Functional testing', 'Integration testing', 'Bug tracking', 'Google Sheets', 'Postman'],
  },
  {
    title: 'Fullstack Developer Mentor',
    company: 'PT DumbWays Indonesia Teknologi',
    period: 'Sep 2025 – Mar 2026',
    location: 'Hybrid',
    description: 'Mentored students building fullstack web applications.',
    achievements: [
      'Mentored 70+ students building fullstack web applications with React.js, Node.js/Express.js, and SQL.',
      'Reviewed code and project features against requirements, pointed out bugs, and walked students through debugging them.',
      'Gave structured feedback on functionality, usability, and code quality before final project submission.',
    ],
    tags: ['React.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Next.js', 'Git'],
  },
  {
    title: 'Front End Developer, Project-Based Virtual Intern',
    company: 'Core Initiative Studio x Rakamin Academy',
    period: 'Apr – May 2025',
    location: 'Remote',
    description: 'Built e-commerce interfaces in a project-based internship.',
    achievements: [
      'Built responsive e-commerce pages with Vue.js and connected them to backend APIs.',
      'Tested features during development and fixed the issues I found.',
      'Applied basic CI/CD and deployment concepts.',
    ],
    tags: ['Vue.js', 'REST API', 'CI/CD'],
  },
  {
    title: 'Lab Assistant & Daily Supervisor',
    company: 'Basic Physics Laboratory, Gunadarma University',
    period: 'Apr 2023 – May 2025',
    location: 'Depok',
    description: 'Ran daily practicum classes and kept lab records.',
    achievements: [
      'Coordinated assistants across 10+ daily practicum classes and kept lab procedures and systems running.',
      'Documented results for 150+ students and kept academic records accurate.',
    ],
    tags: [],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-16 lg:py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-10 text-center text-gray-900 dark:text-white">
            Work <span className="text-primary">experience</span>
          </h2>

          <ol className="space-y-10">
            {experiences.map((exp) => (
              <li key={exp.title} className="reveal relative pl-6 md:pl-10">
                <span className="timeline-line absolute left-0 top-0 bottom-0 w-0.5 bg-primary/30" aria-hidden="true"></span>
                <span className="timeline-dot absolute -left-[5px] top-2 w-3 h-3 rounded-full bg-primary" aria-hidden="true"></span>

                <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                <p className="text-primary font-semibold">{exp.company}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {exp.period}
                  {exp.location && ` · ${exp.location}`}
                </p>

                <p className="text-gray-800 dark:text-gray-200 mb-3">{exp.description}</p>

                <ul className="list-disc pl-5 space-y-2 marker:text-primary text-gray-700 dark:text-gray-300">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>

                {exp.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2 mt-4">
                    {exp.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-3 py-1 rounded-full border border-gray-300 dark:border-white/20 text-xs text-gray-700 dark:text-gray-300"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
