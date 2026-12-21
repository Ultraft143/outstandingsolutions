import { TrendingUp, Calculator, Users, Check } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";

/** Light teal that stays readable on the dark blue background. */
const LIGHT_TEAL = "text-[hsl(168_55%_65%)]";

const services = [
  {
    icon: TrendingUp,
    number: "01",
    title: "Consultoria Financeira Estratégica",
    subtitle: "Crescimento, Estabilidade, Futuro Sólido.",
    description:
      "Somos o seu verdadeiro gabinete de consultoria financeira. Focamo-nos em planeamento estratégico para otimizar o desempenho do seu negócio e garantir a sua estabilidade.",
    features: [
      {
        title: "Apoio à Gestão",
        text: "Fornecemos periodicamente um Relatório Económico-Financeiro que transforma os seus dados em informação estratégica para a tomada de decisões em tempo útil.",
      },
      {
        title: "Gestão de Tesouraria",
        text: "Traçamos estratégias para otimizar o Cash Flow, garantindo liquidez e segurança para os seus investimentos.",
      },
      {
        title: "Planos de Negócios & Due Diligence",
        text: "Ajudamos a iniciar atividades de modo eficiente e a identificar os fatores de criação de valor em transações estratégicas.",
      },
    ],
  },
  {
    icon: Calculator,
    number: "02",
    title: "Contabilidade e Fiscalidade Consultiva",
    subtitle: "Segurança, Transparência, Soluções Fora da Caixa.",
    description:
      "Vamos além do cumprimento de obrigações fiscais. Prestamos serviços de Contabilidade e Fiscalidade em todos os regimes e dimensões, atuando com transparência e rigor.",
    features: [
      {
        title: "Otimização Fiscal",
        text: "Desenhamos as melhores soluções fiscais para a sua empresa, minimizando a carga fiscal e maximizando a eficiência.",
      },
      {
        title: "Contabilidade Consultiva",
        text: "Garantimos o cumprimento legal e a certificação, utilizando a nossa expertise para identificar oportunidades e riscos.",
      },
    ],
  },
  {
    icon: Users,
    number: "03",
    title: "Gestão Estratégica de RH e Apoio a Incentivos IEFP",
    subtitle: "Multidisciplinaridade, Compromisso, Otimização de Custos.",
    description:
      "O capital humano é o seu ativo mais valioso. Oferecemos uma solução multidisciplinar que integra as necessidades de Recursos Humanos com a estratégia financeira.",
    features: [
      {
        title: "Processamento de Remunerações",
        text: "Processamos salários com rigor e sigilo.",
      },
      {
        title: "Apoio a Incentivos",
        text: "Prestamos o melhor aconselhamento e apoio cirúrgico na captação de incentivos disponíveis, nomeadamente candidaturas IEFP e outras formas de apoio à contratação.",
      },
    ],
  },
];

const steps = [
  {
    number: "1",
    title: "Diagnóstico Personalizado",
    description:
      "Realizamos uma reunião inicial para fazer um diagnóstico detalhado das necessidades específicas da sua empresa e dos seus objetivos de crescimento.",
  },
  {
    number: "2",
    title: "Proposta Estratégica",
    description:
      "Analisamos as características únicas do seu negócio e desenhamos uma proposta de trabalho 100% personalizada.",
  },
  {
    number: "3",
    title: "Portabilidade Segura",
    description:
      "Cuidamos de todos os procedimentos burocráticos para a transição com o anterior contabilista.",
  },
  {
    number: "4",
    title: "Integração Consultiva",
    description:
      "Realizamos uma reunião de integração consultiva com a sua equipa para entender a fundo as nuances do seu negócio.",
  },
  {
    number: "5",
    title: "Suporte Especializado e Contínuo",
    description:
      "O nosso compromisso é contínuo. Estamos sempre disponíveis para fornecer o suporte necessário.",
  },
];

export function ServicesSection() {
  return (
    <section id="solucoes">
      {/* Services — glass cards on the dark brand blue */}
      <div className="py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="container mx-auto px-4 relative">
          {/* Header */}
          <AnimatedSection className="max-w-4xl mx-auto text-center mb-16">
            <span className={`inline-block font-semibold text-sm uppercase tracking-wider mb-4 ${LIGHT_TEAL}`}>
              Soluções e Serviços
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              As Nossas Soluções Outstanding{" "}
              <span className="text-gradient-teal">& Serviços Estratégicos</span>
            </h2>
            <p className="text-lg text-secondary-foreground/70 max-w-3xl mx-auto">
              Na Outstanding Solutions, cada cliente é único. Adaptamos os nossos
              serviços para satisfazer as suas necessidades específicas e libertar
              os seus recursos chave.
            </p>
          </AnimatedSection>

          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 120}>
                <article className="h-full rounded-3xl p-8 bg-white/[0.06] border border-white/10 backdrop-blur-sm hover:bg-white/[0.1] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-end justify-between mb-6">
                    <span className="font-display text-6xl font-bold text-white leading-none">
                      {service.number}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-gradient-teal flex items-center justify-center shadow-teal">
                      <service.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="h-0.5 w-12 bg-primary mb-6" />
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-2">
                    {service.title}
                  </h3>
                  <p className={`${LIGHT_TEAL} font-semibold text-sm mb-4`}>
                    {service.subtitle}
                  </p>
                  <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-4 pt-6 border-t border-white/10">
                    {service.features.map((feature) => (
                      <li key={feature.title} className="flex gap-3">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${LIGHT_TEAL}`} />
                        <div>
                          <h4 className="font-semibold text-sm mb-0.5">{feature.title}</h4>
                          <p className="text-secondary-foreground/70 text-sm">{feature.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>

      {/* Process steps — light background */}
      <div className="py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* Process Steps */}
          <div className="max-w-5xl mx-auto">
            <AnimatedSection className="text-center mb-14">
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
                O nosso processo
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                Como Iniciamos a Nossa Parceria Outstanding?
              </h3>
              <p className="text-lg text-muted-foreground">
                Um processo de sucesso: Transparência e Segurança em 5 Etapas
              </p>
            </AnimatedSection>

            <div className="relative">
              {/* Connection line — from first ball center to last ball center */}
              <div className="pointer-events-none absolute left-12 top-12 bottom-12 w-0.5 bg-gradient-to-b from-primary via-primary/40 to-primary hidden md:block" />

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <AnimatedSection
                    key={step.number}
                    animation="fade-left"
                    delay={index * 100}
                  >
                    <div className="group relative flex gap-6 md:gap-8 items-start p-4 rounded-2xl hover:bg-cream transition-colors">
                      <div className="flex-shrink-0 relative z-10">
                        <div className="relative">
                          <div className="absolute inset-0 rounded-full bg-primary/20 group-hover:animate-pulse-ring" />
                          <div className="relative w-16 h-16 rounded-full bg-gradient-teal flex items-center justify-center shadow-teal group-hover:scale-110 transition-transform">
                            <span className="font-display text-2xl font-bold text-primary-foreground">
                              {step.number}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex-grow pt-2">
                        <h4 className="font-display text-xl font-semibold text-foreground mb-2">
                          {step.title}
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
