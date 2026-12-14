import Image from 'next/image';
import {
  FaGraduationCap,
  FaBriefcase,
} from 'react-icons/fa';

const organizations = {
  ctu: { name: 'Colorado Technical University', logo: 'colorado-technical-university.webp' },
  csuGlobal: { name: 'Colorado State University Global Campus', logo: 'csu-global.webp' },
  york: { name: 'CUNY York College', logo: 'york-college.webp' },
  bmcc: { name: 'CUNY Borough of Manhattan Community College', logo: 'bmcc.webp' },
  dhaka: { name: 'University of Dhaka, Bangladesh', logo: 'university-of-dhaka.webp' },
  varsity: { name: 'Varsity Tutors', logo: 'varsity-tutors.webp' },
  usps: { name: 'United States Postal Service', logo: 'usps.webp' },
  nycDoe: { name: 'New York City Department of Education', logo: 'nyc-department-of-education.webp' },
  ssc: { name: 'SS&C Technologies', logo: 'ssc-technologies.webp' },
  garden: { name: 'The Garden School', logo: 'garden-school.webp' },
} as const;

type OrganizationId = keyof typeof organizations;

interface EducationEntry {
  degree: string;
  field: string;
  organization: OrganizationId;
  date: string;
  honors?: string[];
}

interface ExperienceRole {
  title: string;
  date: string;
  bullets: string[];
}

interface ExperienceEntry {
  organization: OrganizationId;
  roles: ExperienceRole[];
}

const education: EducationEntry[] = [
  {
    degree: 'Doctor of Computer Science',
    field: 'Specialization: Cybersecurity and Information Assurance',
    organization: 'ctu',
    date: 'Mar 2025 – Jul 2028 (expected)',
    honors: [
      'Dissertation: Class-Targeted Differentially Private Training for Network Intrusion Detection: ' +
        'A Controlled Experiment Within Design Science Research',
    ],
  },
  {
    degree: 'Master of Science',
    field: 'Data Analytics and Cybersecurity',
    organization: 'csuGlobal',
    date: 'Aug 2023 – Mar 2025',
    honors: [
      "Dean's List — graduated with highest honors, GPA 4.0",
    ],
  },
  {
    degree: 'Bachelor of Science',
    field: 'Mathematics and Computer Science',
    organization: 'york',
    date: 'Jan 2018 – Dec 2019',
    honors: [
      "Dean's List",
    ],
  },
  {
    degree: 'Associate of Science',
    field: 'Mathematics',
    organization: 'bmcc',
    date: 'Jan 2014 – Aug 2015',
    honors: [
      "Dean's List — three occasions; perfect GPA in major coursework",
      'Ernesto Malave Merit Scholarship, University Student Senate of CUNY, 2015',
      'Guttman Transfer Scholarship, Stella and Charles Guttman Foundation, 2015',
    ],
  },
  {
    degree: 'Bachelor of Science — Pure Mathematics',
    field: 'Did not complete',
    organization: 'dhaka',
    date: '2009 – 2012',
    honors: [
      'University Math Olympiad Champion, 2011',
      'Invited to set Olympiad questions for the 2014 and 2015 events',
    ],
  },
];

const experience: ExperienceEntry[] = [
  {
    organization: 'varsity',
    roles: [
      {
        title: 'Mathematics Tutor',
        date: 'Jun 2026 – Present',
        bullets: [
          'Provide individualized mathematics instruction from elementary mathematics through calculus and differential equations.',
          'Communicate complex mathematical concepts in a clear and understandable manner.',
          'Develop personalized lesson plans and practice problems to address students\' needs.',
          'Track student progress and adjust teaching strategies accordingly.',
        ],
      },
      {
        title: 'Mathematics & Science Tutor',
        date: 'Dec 2015 – Jan 2018',
        bullets: [
          'Tutored students from fifth grade through undergraduate level in mathematics and science.',
          'Reviewed curriculum topics and assisted with homework, projects, and test preparation.',
          'Helped students strengthen their understanding of key concepts covered in class.',
        ],
      },
    ],
  },
  {
    organization: 'usps',
    roles: [
      {
        title: 'Computer Systems Analyst — Programmer',
        date: 'Jan 2024 – Present',
        bullets: [
          'Design, develop, and maintain enterprise software supporting national postal operations and internal business workflows.',
          'Modernize mission-critical applications with an emphasis on maintainability, reliability, and operational continuity.',
          'Translate business and operational requirements into implementable software changes through analysis, design reviews, and cross-team collaboration.',
          'Participate in build and deployment workflows using Jenkins, Application Lifecycle Management, and the Advanced Distribution Management System.',
          'Conduct code reviews and uphold coding standards and security best practices.',
        ],
      },
      {
        title: 'Computer Systems Analyst — Associate Programmer',
        date: 'Jun 2023 – Dec 2023',
        bullets: [
          'Supported software analysis and development across USPS operational workflows during onboarding into enterprise systems and delivery processes.',
          'Participated in requirement interpretation, solution design discussions, and implementation support for production-oriented applications.',
          'Assisted with onboarding documentation and environment setup guidance for new team members.',
        ],
      },
    ],
  },
  {
    organization: 'nycDoe',
    roles: [
      {
        title: 'Substitute Teacher',
        date: 'Sep 2020 – May 2023',
        bullets: [
          'Delivered instructional and classroom-management processes for assigned teachers.',
          'Followed the curriculum and lesson plans provided by the regular teacher.',
          'Supervised students in classrooms, hallways, and cafeterias.',
          'Recorded attendance and documented daily notes.',
        ],
      },
    ],
  },
  {
    organization: 'ssc',
    roles: [
      {
        title: 'Application Developer',
        date: 'Mar 2017 – Mar 2023',
        bullets: [
          'Built enterprise Java applications for healthcare and financial services.',
          'Implemented Spring Boot and JPA service layers, reducing batch processing time by 20%.',
          'Reduced issue recurrence by 25% via performance tuning and JUnit/Postman testing.',
        ],
      },
    ],
  },
  {
    organization: 'garden',
    roles: [
      {
        title: 'Guest Teacher — Mathematics & Life Science',
        date: 'Sep 2022',
        bullets: [
          'Taught seventh-grade Algebra and Life Science and eighth-grade Algebra.',
          'Assigned and evaluated homework and assessments and provided constructive feedback.',
        ],
      },
    ],
  },
  {
    organization: 'bmcc',
    roles: [
      {
        title: 'Mathematics Tutor',
        date: 'Mar 2014 – Aug 2021',
        bullets: [
          'Tutored approximately 30 students per semester across the Math Lab, ASAP, and Summer Immersion programs.',
          'Supported algebra, quantitative reasoning, calculus, differential equations, and physics.',
          'Served as a liaison between professors and students and provided progress updates.',
        ],
      },
      {
        title: 'Adjunct College Lab Instructor — Calculus I (Maple)',
        date: 'Sep 2017 – Aug 2019',
        bullets: [
          'Taught Calculus I laboratory sessions using Maple and Desmos.',
          'Provided visual explanations of theory and evaluated student progress.',
          'Tracked assignments, attendance, and test scores.',
        ],
      },
      {
        title: 'Lead Supplemental Instructor',
        date: 'Jan 2017 – Aug 2019',
        bullets: [
          'Facilitated biweekly small-group study sessions alongside regular course attendance.',
          'Prepared structured supplemental instruction covering challenging course material.',
          'Helped students develop effective study skills and maximize academic potential.',
        ],
      },
    ],
  },
  {
    organization: 'york',
    roles: [
      {
        title: 'College Assistant — Computer Lab',
        date: 'Sep 2019 – Mar 2020',
        bullets: [
          'Patched software and installed updates to address security vulnerabilities.',
          'Replaced malfunctioning hardware components.',
          'Supported computer-lab operations and assisted non-technical users.',
        ],
      },
    ],
  },
];

function OrganizationLogo({ organization }: { organization: OrganizationId }) {
  return (
    <Image
      src={`/resume-logos/${organizations[organization].logo}`}
      alt=""
      width={56}
      height={56}
      className="h-12 w-12 rounded-lg border border-white/15 bg-white object-contain sm:h-14 sm:w-14"
    />
  );
}

export default function Resume() {
  return (
    <section id="resume" aria-labelledby="resume-heading" className="bg-[#1a1a1a] py-12 text-white sm:py-16">
      <h2 id="resume-heading" className="mb-10 px-4 text-center text-3xl font-bold sm:mb-14 sm:text-4xl">
        Resume
      </h2>

      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:space-y-8 sm:px-6">
        <div className="min-w-0 rounded-lg bg-gray-800 p-4 shadow-lg sm:p-6">
          <h3 className="flex items-center gap-3 text-lg font-semibold leading-snug sm:text-xl">
            <FaGraduationCap className="shrink-0 text-accent" aria-hidden="true" /> Education
          </h3>
          <ul className="mt-4 divide-y divide-gray-700 border-t border-gray-700">
            {education.map((entry) => (
              <li key={entry.organization} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-4 last:pb-0 sm:gap-5 sm:py-5">
                <OrganizationLogo organization={entry.organization} />
                <div className="wrap-break-word">
                  <h4 className="text-base leading-snug font-semibold sm:text-lg">{organizations[entry.organization].name}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-gray-200 sm:text-base">
                    {entry.degree}<span className="text-gray-400"> · {entry.field}</span>
                  </p>
                  <p className="mt-1 text-sm text-gray-400">{entry.date}</p>
                  {entry.honors && (
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-[15px] leading-relaxed text-gray-300 marker:text-accent sm:text-base">
                      {entry.honors.map((honor) => <li key={honor}>{honor}</li>)}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-lg bg-gray-800 p-4 shadow-lg sm:p-6">
          <h3 className="flex items-center gap-3 text-lg font-semibold leading-snug sm:text-xl">
            <FaBriefcase className="shrink-0 text-accent" aria-hidden="true" /> Experience
          </h3>
          <ul className="mt-4 divide-y divide-gray-700 border-t border-gray-700">
            {experience.map((entry) => {
              const hasMultipleRoles = entry.roles.length > 1;

              return (
                <li key={entry.organization} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-4 last:pb-0 sm:gap-5 sm:py-5">
                  <OrganizationLogo organization={entry.organization} />
                  <div className="wrap-break-word">
                    <h4 className="text-base leading-snug font-semibold sm:text-lg">{organizations[entry.organization].name}</h4>
                    <ul className={hasMultipleRoles ? 'mt-3 space-y-4' : 'mt-1'}>
                      {entry.roles.map((role) => (
                        <li
                          key={`${role.title}-${role.date}`}
                          className={hasMultipleRoles
                            ? 'relative pl-4 before:absolute before:top-1.5 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent after:absolute after:top-4 after:-bottom-4 after:left-[2.5px] after:w-px after:bg-gray-600 last:after:hidden'
                            : undefined}
                        >
                          <h5 className="text-[15px] font-medium leading-snug text-gray-200 sm:text-base">{role.title}</h5>
                          <p className="mt-1 text-sm text-gray-400">{role.date}</p>
                          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[15px] leading-relaxed text-gray-300 marker:text-accent sm:text-base">
                            {role.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
