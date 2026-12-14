import Image from 'next/image';

const communityContributions = [
  {
    title: 'Quora',
    logo: '/outreach-logos/quora.webp',
    activity: '4.3k answers · 6.1k followers combined',
    profiles: [
      {
        label: 'Old Profile',
        url: 'https://www.quora.com/profile/Awnon-Bhowmik',
      },
      {
        label: 'New Profile',
        url: 'https://www.quora.com/profile/%E0%A6%85%E0%A6%A8%E0%A6%A8-%E0%A6%AD%E0%A7%8C%E0%A6%AE%E0%A6%BF%E0%A6%95-Awnon-Bhowmik',
      },
    ],
    points: [
      'Answers span calculus, linear algebra, number theory, and computer science',
      'Top Writer in Calculus, Integration, Linear Algebra, and related subjects',
      'Featured in Quora Digest',
      'Recognized as a subject-matter authority by platform and community',
      'Answers consistently upvoted and cited as reference material by students and educators',
    ],
  },
  {
    title: 'Mathematics Stack Exchange',
    logo: '/outreach-logos/math-stack-exchange.webp',
    activity: '66 answers · 28k reached',
    profiles: [
      {
        label: 'View Profile',
        url: 'https://math.stackexchange.com/users/awnon-bhowmik',
      },
    ],
    points: [
      'Answers span undergraduate and graduate mathematics',
      'Addressed problems in real analysis, abstract algebra, number theory, and discrete mathematics',
      'Engaged with both student and research-level questions, bridging theory and application',
      'Received consistent upvotes and positive feedback from students and researchers worldwide',
      'Contributions reflect depth aligned with academic research in pure and applied mathematics',
    ],
  },
];

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="py-12 sm:py-16 bg-[#1a1a1a] text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        <div className="text-center mb-10 sm:mb-14">
          <h2 id="achievements-heading" className="text-3xl sm:text-4xl font-bold text-white">Community & Scholarly Outreach</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto text-[15px] sm:text-base leading-relaxed text-center">
            Public contributions to mathematics and computer science education across online
            scholarly communities.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">
          {communityContributions.map((item) => (
            <article
              key={item.title}
              className="flex min-w-0 flex-col rounded-lg bg-gray-800 p-4 shadow-lg sm:p-6"
            >
              <header className="flex items-center gap-3 border-b border-gray-700 pb-4">
                <Image
                  src={item.logo}
                  alt=""
                  width={56}
                  height={56}
                  className="h-12 w-12 shrink-0 rounded-lg border border-white/15 bg-white object-contain sm:h-14 sm:w-14"
                />
                <div className="min-w-0">
                  <h3 className="text-lg leading-snug font-semibold wrap-break-word text-white sm:text-xl">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-300">{item.activity}</p>
                </div>
              </header>
              <ul className="mt-4 mb-5 list-disc space-y-2 pl-5 text-[15px] leading-relaxed marker:text-accent sm:text-base">
                {item.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2">
                {item.profiles.map((profile) => (
                  <a
                    key={profile.url}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded border border-accent px-3 py-1.5 text-sm text-accent transition-colors hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {profile.label}<span className="sr-only"> on {item.title}</span>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
