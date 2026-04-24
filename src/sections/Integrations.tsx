import { useScrollReveal } from '../hooks/useScrollReveal';
import { GitHubIcon, VercelIcon, DockerIcon, KubernetesIcon, AWSIcon, TerraformIcon, CircleCIIcon, GitLabIcon, RailwayIcon, FlyIcon } from '../components/Logos';

const platforms = [
  { name: 'GitHub Actions', icon: GitHubIcon },
  { name: 'Vercel', icon: VercelIcon },
  { name: 'Docker', icon: DockerIcon },
  { name: 'Kubernetes', icon: KubernetesIcon },
  { name: 'AWS', icon: AWSIcon },
  { name: 'Terraform', icon: TerraformIcon },
  { name: 'CircleCI', icon: CircleCIIcon },
  { name: 'GitLab', icon: GitLabIcon },
  { name: 'Railway', icon: RailwayIcon },
  { name: 'Fly.io', icon: FlyIcon },
];

export default function Integrations() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="bg-kn-light py-24 md:py-16">
      <div ref={ref} className="max-w-[1200px] mx-auto px-6">
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-3xl md:text-4xl font-semibold text-kn-text-dark tracking-[-0.01em]">
            Works with your stack.
          </h2>
          <p className="mt-3 text-base text-kn-text-dark-secondary max-w-[480px] mx-auto">
            Native integrations for the tools you already use. No custom scripts required.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {platforms.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.name}
                className={`bg-white border border-kn-border-light rounded-xl p-5 flex items-center gap-3 hover:border-kn-accent/40 hover:shadow-card-hover transition-all duration-300 cursor-default ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                style={{ transitionDelay: `${i * 50}ms`, transitionDuration: '500ms' }}
              >
                <span className="text-kn-text-dark-secondary">
                  <Icon className="w-6 h-6" />
                </span>
                <span className="text-sm font-medium text-kn-text-dark">{p.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
