const socialLinks = [
  {
    href: 'https://github.com/ayu-andini',
    label: 'GitHub',
    icon: (
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    ),
  },
  {
    href: 'https://www.linkedin.com/in/ayu-andinii',
    label: 'LinkedIn',
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
]

export default function Hero() {
  return (
    <section id="hero" className="pt-28 pb-16 lg:min-h-screen lg:flex lg:items-center bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          <div className="lg:w-1/2 space-y-6 text-center lg:text-left hero-scroll-text">
            <div className="space-y-3">
              <h1 className="hero-in text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="gradient-text">Ayu Andini</span>
              </h1>
              <p className="hero-in text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-800 dark:text-gray-100" style={{ animationDelay: '80ms' }}>
                QA Engineer
              </p>
              <p className="hero-in text-gray-600 dark:text-gray-400" style={{ animationDelay: '140ms' }}>
                Depok, Indonesia
              </p>
            </div>

            <p className="hero-in text-base sm:text-lg text-gray-700 dark:text-gray-300 max-w-xl mx-auto lg:mx-0" style={{ animationDelay: '200ms' }}>
              I test web, mobile, and API applications and write bug reports that developers can act on.
              At PT Akusara Gautama Solution I run UAT for government web applications, from writing the
              scenarios to re-testing every fix. Before QA I worked as a fullstack developer and mentor,
              which helps me reproduce bugs and talk them through with developers.
            </p>

            <div className="hero-in flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4" style={{ animationDelay: '280ms' }}>
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white dark:text-gray-900 font-medium text-center hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition"
              >
                See my QA project
              </a>
              <a
                href="mailto:ayuandi517@gmail.com"
                className="px-8 py-3 border-2 border-primary rounded-full text-primary font-medium text-center hover:bg-primary hover:text-white dark:hover:text-gray-900 active:scale-95 transition"
              >
                Email me
              </a>
            </div>

            <div className="hero-in flex gap-3 justify-center lg:justify-start" style={{ animationDelay: '340ms' }}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-200 text-gray-800 dark:bg-white/10 dark:text-white hover:bg-primary hover:text-white dark:hover:text-gray-900 active:scale-95 transition"
                  aria-label={link.label}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {link.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center hero-scroll-photo">
            <img
              src="/Ayu-Andini.webp"
              alt="Portrait of Ayu Andini"
              width={768}
              height={768}
              fetchPriority="high"
              className="hero-photo-in w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border-4 border-primary/40"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
