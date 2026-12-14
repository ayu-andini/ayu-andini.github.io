const certifications = [
  {
    name: 'QA Engineer Bootcamp',
    issuer: 'Nusacodes',
    year: '2026',
    url: 'https://nusacodes.com/verify/OX2311OG267S',
  },
  { name: 'Junior Web Programmer', issuer: 'BNSP', year: '2024' },
  { name: 'Basic Web Application Development', issuer: 'Gunadarma University', year: '2024' },
  { name: 'Cloud Computing Cohort', issuer: 'Bangkit Academy by Google', year: '2023 – 2024' },
  { name: 'Basic Web Application Design', issuer: 'Gunadarma University', year: '2023' },
  { name: 'JavaScript Programming Language Fundamental', issuer: 'Gunadarma University', year: '2023' },
  { name: 'Microsoft SQL Server for Beginner & Intermediate', issuer: 'Gunadarma University', year: '2021 – 2023' },
]

export default function About() {
  return (
    <section id="about" className="py-16 lg:py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="reveal text-4xl lg:text-5xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            About <span className="text-primary">me</span>
          </h2>

          <div className="reveal space-y-4 text-lg text-gray-700 dark:text-gray-300">
            <p>
              I studied Information Systems at Gunadarma University and started on the development side:
              building web applications with Laravel, Vue.js, and Express.js, then mentoring 70+ fullstack
              students at DumbWays, where I reviewed their projects against the requirements and helped them debug.
            </p>
            <p>
              Since July 2026 I have worked as a Project Coordinator handling QA/UAT and QC at PT Akusara Gautama
              Solution, on two government web applications. In October and November 2026 I completed the Nusacodes
              QA Engineer Bootcamp, which covered test case design, bug reporting, API testing with Postman, mobile
              app testing, and SQL database testing.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 mt-12">
            <div className="reveal">
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Education</h3>
              <p className="font-semibold text-gray-900 dark:text-white">Bachelor of Information Systems (S.Kom)</p>
              <p className="text-gray-700 dark:text-gray-300">Gunadarma University, 2020 – 2024</p>
              <p className="text-gray-700 dark:text-gray-300">GPA 3.74 / 4.00</p>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                Courses closest to QA work: System Testing and Implementation, Human-Computer Interaction,
                Information Systems Audit, and System Performance Analysis.
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: '120ms' }}>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Certifications</h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <p className="font-semibold text-gray-900 dark:text-white">{cert.name}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {cert.issuer}, {cert.year}
                      {cert.url && (
                        <>
                          {' · '}
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-medium underline underline-offset-4 hover:no-underline"
                          >
                            Verify<span className="sr-only"> {cert.name} certificate</span>
                          </a>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
