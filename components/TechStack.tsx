const testing = [
  'Manual testing (web and mobile)',
  'User acceptance testing (UAT)',
  'Test scenario and test case design',
  'Bug reporting and defect tracking',
  'Functional, integration, and end-to-end testing',
  'API testing with Postman',
  'Re-testing fixes in production',
]

const groups = [
  {
    title: 'Tools',
    items: ['Postman', 'Chrome DevTools', 'Google Sheets', 'Trello', 'Notedd', 'Git & GitHub', 'Claude', 'ChatGPT'],
  },
  {
    title: 'Technical background',
    items: ['JavaScript', 'React.js', 'Vue.js', 'Next.js', 'Express.js', 'PHP (Laravel)', 'MySQL', 'PostgreSQL', 'SQL Server', 'REST API'],
  },
  {
    title: 'Other',
    items: ['Requirements analysis (BRD)', 'Technical documentation', 'User manuals', 'SDLC', 'Stakeholder communication'],
  },
]

export default function TechStack() {
  return (
    <section id="skills" className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-10 text-center text-gray-900 dark:text-white">
            <span className="text-primary">Skills</span> and tools
          </h2>

          <div className="reveal mb-12">
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Testing</h3>
            <ul className="flex flex-wrap gap-3">
              {testing.map((skill) => (
                <li
                  key={skill}
                  className="px-4 py-2 rounded-full border border-primary/40 bg-primary/10 text-gray-900 dark:text-white font-medium"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 lg:grid-cols-3">
            {groups.map((group, i) => (
              <div key={group.title} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">{group.title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1.5 rounded-full border border-gray-300 dark:border-white/20 text-sm text-gray-700 dark:text-gray-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="reveal mt-12 text-center text-gray-700 dark:text-gray-300">
            Learning next: SQL for database testing and test automation.
          </p>
        </div>
      </div>
    </section>
  )
}
