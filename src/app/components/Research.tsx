import Image from 'next/image';
import {
  FaShieldAlt,
  FaLock,
  FaBrain,
  FaNetworkWired,
  FaProjectDiagram,
  FaBalanceScale,
} from 'react-icons/fa';

const researchAreas = [
  {
    icon: <FaShieldAlt size={36} />,
    title: 'Privacy-Preserving Threat Detection',
    description:
      'Applying differential privacy and privacy-preserving machine learning techniques to ' +
      'cybersecurity problems, balancing formal mathematical guarantees with real-world utility.',
  },
  {
    icon: <FaLock size={36} />,
    title: 'Differential Privacy Theory',
    description:
      'Analyzing (ε, δ)-differential privacy mechanisms in the context of classification and anomaly ' +
      'detection tasks. Characterizing the privacy-utility tradeoff across varying privacy budgets and threat models.',
  },
  {
    icon: <FaBrain size={36} />,
    title: 'Adversarial Robustness',
    description:
      'Studying the robustness properties of privacy-preserving models under adversarial ' +
      'conditions and their implications for secure system design.',
  },
  {
    icon: <FaNetworkWired size={36} />,
    title: 'Applied Cryptography',
    description:
      'Designing and analyzing novel cryptographic constructions, including hybrid cryptosystems, ' +
      'trapdoor functions, and encryption schemes grounded in number theory and algebraic structures.',
  },
  {
    icon: <FaProjectDiagram size={36} />,
    title: 'Mathematical Modeling',
    description:
      'Applying analytical and computational models to complex systems — from cryptographic algorithm ' +
      'design to environmental transport dynamics — using formal mathematical frameworks.',
  },
  {
    icon: <FaBalanceScale size={36} />,
    title: 'Governance & Compliance Alignment',
    description:
      'Examining how formal privacy frameworks — differential privacy, federated learning — map to ' +
      'regulatory requirements such as GDPR and sector-specific data protection standards.',
  },
];

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-heading" className="py-12 sm:py-16 bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 id="research-heading" className="text-3xl sm:text-4xl font-bold text-white">Research Focus</h2>
        </div>

        {/* Dissertation Overview — image + text */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 sm:mb-16 space-y-8 sm:space-y-12 lg:space-y-0 lg:space-x-16">
          {/* Image */}
          <div className="w-full lg:w-1/3 flex justify-center">
            <div className="w-56 sm:w-72 max-w-full rounded-full overflow-hidden shadow-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-105">
              <Image
                src="/research.webp"
                alt="Research overview"
                width={300}
                height={300}
                className="w-full h-auto rounded-full"
              />
            </div>
          </div>

          {/* Text */}
          <div className="w-full lg:w-2/3 space-y-4 sm:space-y-6">
            <p className="text-base sm:text-lg text-gray-300 text-left md:text-justify leading-relaxed">
              A network security tool can get most of its predictions right and still
              miss rare attacks. The network records it learns from can also reveal
              sensitive activity. My doctoral research asks whether the tool can{' '}
              <span className="text-accent">catch more of the attacks it tends to miss</span>{' '}
              while protecting those records.
            </p>

            <p className="text-base sm:text-lg text-gray-300 text-left md:text-justify leading-relaxed">
              I plan to compare two ways of choosing training examples. One gives the
              tool more practice with the kinds of attacks it struggles to recognize
              when privacy protections are in place. Both approaches use the same{' '}
              <span className="text-accent">differential privacy</span> limit on what the
              trained tool can reveal about any one record. I’ll check which attacks
              each approach catches and how often it mistakes normal traffic for an attack.
            </p>

            <p className="text-base sm:text-lg text-gray-300 text-left md:text-justify leading-relaxed">
              Alongside my dissertation work, I maintain an active program in{' '}
              <span className="text-accent">applied cryptography</span>, with peer-reviewed
              publications on novel encryption schemes, trapdoor function design, and
              post-quantum approaches to cryptosystem construction. My published work also
              extends to{' '}
              <span className="text-accent">mathematical modeling</span>, including
              interdisciplinary contributions to environmental transport dynamics.
            </p>

            <p className="text-base sm:text-lg text-gray-300 text-left md:text-justify leading-relaxed">
              This agenda also includes{' '}
              <span className="text-accent">adversarial robustness</span> and governance:
              evaluating how privacy-preserving systems hold up under attack and how formal
              privacy frameworks map to regulatory requirements such as{' '}
              <span className="text-accent">GDPR</span>.
            </p>
          </div>
        </div>

        {/* Research Areas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {researchAreas.map((area) => (
            <div
              key={area.title}
              className="min-w-0 flex flex-col items-start bg-gray-800 p-4 sm:p-7 rounded-lg shadow-lg hover:shadow-xl motion-safe:transition-shadow"
            >
              <div className="mb-4 text-accent" aria-hidden="true">{area.icon}</div>
              <h3 className="text-lg font-semibold leading-snug wrap-break-word text-white mb-2">{area.title}</h3>
              <p className="text-gray-400 text-[15px] sm:text-base leading-relaxed text-left md:text-justify">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
