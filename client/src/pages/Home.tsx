import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Zap, Shield, Brain } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

/**
 * Design Philosophy: Healthcare Innovation + Minimalist Elegance
 * Color Palette: Teal (#0D7377) + Sage Green (#90BE6D) + Coral (#F94144)
 * Typography: Poppins (headlines) + Inter (body)
 * Layout: Asymmetric with progressive disclosure
 */

export default function Home() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-[#90BE6D] flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-primary">Prevention Spine</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setLocation("/workflow")}
              className="text-sm hover:text-primary transition-colors"
            >
              Workflow
            </button>
            <a href="#capabilities" className="text-sm hover:text-primary transition-colors">
              Capabilities
            </a>
            <a href="#impact" className="text-sm hover:text-primary transition-colors">
              Impact
            </a>
            <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663605966571/dm3uK3uYytc7F6w3HdhDdK/hero-background-2T8H2dqtxArBDRhBbq5trq.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-[#90BE6D]/10 border border-[#90BE6D]/30">
                <span className="text-sm font-semibold text-[#0D7377]">AI-Powered Prevention</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                The <span className="text-primary">Prevention Spine</span>
              </h1>

              <p className="text-xl text-foreground/80 leading-relaxed max-w-lg">
                Unified AI Platform transforming routine medical imaging into comprehensive systemic health insights. Detect risks early, intervene sooner, save lives.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                  onClick={() => setLocation("/workflow")}
                >
                  Explore Platform <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>

              <div className="flex gap-8 pt-8 text-sm">
                <div>
                  <div className="font-bold text-2xl text-primary">3+</div>
                  <div className="text-foreground/60">Imaging Modalities</div>
                </div>
                <div>
                  <div className="font-bold text-2xl text-primary">4+</div>
                  <div className="text-foreground/60">Risk Assessments</div>
                </div>
                <div>
                  <div className="font-bold text-2xl text-primary">100%</div>
                  <div className="text-foreground/60">AI-Powered</div>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
            <button
              onClick={() => setLocation("/workflow")}
              className="group cursor-pointer"
            >
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663605966571/dm3uK3uYytc7F6w3HdhDdK/workflow-accent-MEeRgvTJ6ffVdmGaAdKCBv.webp"
                alt="Unified AI Platform Workflow"
                className="w-full h-auto rounded-2xl shadow-2xl group-hover:shadow-2xl transition-shadow"
              />
            </button>
            </div>
          </div>
        </div>
      </section>

      {/* Imaging Modalities Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Multiple Imaging Modalities</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              The platform integrates diverse imaging sources to create a comprehensive health profile
            </p>
          </div>

          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663605966571/dm3uK3uYytc7F6w3HdhDdK/imaging-modalities-Krqx8b3cWjZkPhTvpCRqGF.webp"
            alt="Imaging Modalities"
            className="w-full h-auto rounded-2xl shadow-lg mb-12"
          />

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-l-4 border-l-primary hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-3 text-primary">Dental X-Rays</h3>
              <p className="text-foreground/70">
                Panoramic imaging reveals carotid calcifications, bone density patterns, and periodontal markers indicating systemic cardiovascular and metabolic health.
              </p>
            </Card>

            <Card className="p-8 border-l-4 border-l-[#90BE6D] hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-3" style={{ color: "#90BE6D" }}>
                Retinal Scans
              </h3>
              <p className="text-foreground/70">
                Fundus and OCT imaging captures microvascular changes, oxygen saturation patterns, and vessel geometry—early indicators of diabetes, hypertension, and stroke risk.
              </p>
            </Card>

            <Card className="p-8 border-l-4 border-l-[#F94144] hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-3" style={{ color: "#F94144" }}>
                Future Imaging
              </h3>
              <p className="text-foreground/70">
                The platform architecture supports expansion to additional modalities including skin analysis, capillaroscopy, and other emerging diagnostic imaging techniques.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              A seamless workflow from image acquisition to clinical decision support
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                id: "step1",
                title: "Image Acquisition",
                description:
                  "Routine clinical imaging is captured during standard patient visits—dental X-rays, retinal scans, or other modalities.",
                icon: "📸",
              },
              {
                id: "step2",
                title: "AI Analysis",
                description:
                  "Specialized deep learning models analyze images to detect physiological biomarkers: calcifications, vascular patterns, bone density, and more.",
                icon: "🧠",
              },
              {
                id: "step3",
                title: "Risk Correlation",
                description:
                  "The AI correlates detected biomarkers with clinical outcomes, assessing risks for diabetes, cardiovascular disease, stroke, and osteoporosis.",
                icon: "📊",
              },
              {
                id: "step4",
                title: "Unified Dashboard",
                description:
                  "All insights aggregate into a single patient dashboard with color-coded risk indicators (green, yellow, red) for each condition.",
                icon: "📈",
              },
              {
                id: "step5",
                title: "Referral Pathways",
                description:
                  "Based on risk assessment, the system recommends appropriate specialist referrals—GPs, cardiologists, ophthalmologists, or dental specialists.",
                icon: "🔗",
              },
            ].map((step, index) => (
              <div
                key={step.id}
                className="group cursor-pointer"
                onClick={() => toggleSection(step.id)}
              >
                <div className="flex items-start gap-6 p-6 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-[#90BE6D]/20 flex items-center justify-center text-2xl">
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-primary">
                        Step {index + 1}: {step.title}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors" />
                    </div>
                    <p className="text-foreground/70 mt-2">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Capabilities Section */}
      <section id="capabilities" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">AI-Powered Capabilities</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Advanced machine learning models trained to detect subtle biomarkers invisible to the human eye
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Calcification Detection",
                description: "Identifies carotid artery calcifications in dental X-rays, a strong predictor of cardiovascular disease.",
                icon: <Zap className="w-6 h-6" />,
              },
              {
                title: "Vascular Analysis",
                description:
                  "Analyzes retinal vessel patterns, oxygen saturation, and morphology to assess cardiovascular and metabolic health.",
                icon: <Shield className="w-6 h-6" />,
              },
              {
                title: "Bone Density Assessment",
                description: "Evaluates mandibular bone density from dental imaging to predict osteoporosis risk and skeletal health.",
                icon: <CheckCircle2 className="w-6 h-6" />,
              },
              {
                title: "Systemic Risk Correlation",
                description:
                  "Integrates multiple biomarkers to generate comprehensive risk profiles for diabetes, stroke, and other conditions.",
                icon: <Brain className="w-6 h-6" />,
              },
            ].map((capability, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-[#90BE6D]/20 flex items-center justify-center text-primary mb-4">
                  {capability.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{capability.title}</h3>
                <p className="text-foreground/70">{capability.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Clinical Impact Section */}
      <section id="impact" className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold">Clinical Impact</h2>

              <div className="space-y-6">
                {[
                  {
                    title: "Early Detection",
                    description:
                      "Identify at-risk patients during routine non-invasive exams, enabling preventative interventions before major clinical events.",
                  },
                  {
                    title: "Improved Outcomes",
                    description:
                      "Early intervention significantly reduces morbidity and mortality from chronic diseases like diabetes, cardiovascular disease, and stroke.",
                  },
                  {
                    title: "Cost Reduction",
                    description:
                      "Preventative care reduces long-term healthcare costs by avoiding expensive emergency interventions and hospitalizations.",
                  },
                  {
                    title: "Patient Empowerment",
                    description:
                      "Patients gain actionable insights about their health status, motivating lifestyle changes and proactive health management.",
                  },
                ].map((impact, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#90BE6D] flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{impact.title}</h3>
                      <p className="text-foreground/70">{impact.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-[#90BE6D]/10 rounded-2xl p-12 border border-primary/20">
              <div className="space-y-8">
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">85%</div>
                  <p className="text-foreground/70">Earlier detection of cardiovascular disease through carotid calcification analysis</p>
                </div>
                <div className="border-t border-primary/20 pt-8">
                  <div className="text-5xl font-bold text-primary mb-2">70%</div>
                  <p className="text-foreground/70">Improvement in diabetes risk prediction accuracy with integrated biomarkers</p>
                </div>
                <div className="border-t border-primary/20 pt-8">
                  <div className="text-5xl font-bold text-primary mb-2">$2.3M</div>
                  <p className="text-foreground/70">Average healthcare cost savings per 1,000 patients through preventative intervention</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Risk Dashboard Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Unified Risk Dashboard</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Comprehensive patient health assessment in a single, intuitive interface
            </p>
          </div>

          <Card className="p-12 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-[#90BE6D]/5">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { name: "Diabetes Risk", status: "🟢", color: "text-[#90BE6D]" },
                { name: "CVD Risk", status: "🟡", color: "text-[#FFB703]" },
                { name: "Stroke Risk", status: "🔴", color: "text-[#F94144]" },
                { name: "Osteoporosis", status: "🟢", color: "text-[#90BE6D]" },
              ].map((risk, index) => (
                <div key={index} className="text-center">
                  <div className="text-5xl mb-3">{risk.status}</div>
                  <h3 className="font-bold text-lg mb-2">{risk.name}</h3>
                  <p className="text-sm text-foreground/60">
                    {risk.status === "🟢" && "Low Risk"}
                    {risk.status === "🟡" && "Moderate Risk"}
                    {risk.status === "🔴" && "High Risk"}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <h3 className="text-xl font-bold mb-4">Key Insights</h3>
              <ul className="space-y-3">
                {[
                  "Carotid calcification detected in dental X-ray",
                  "Elevated blood pressure indicated by retinal vessel narrowing",
                  "Recommend cardiology consultation",
                  "Lifestyle modifications advised",
                ].map((insight, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-primary font-bold">→</span>
                    <span className="text-foreground/70">{insight}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8">
              <h3 className="text-xl font-bold mb-4">Recommended Actions</h3>
              <ul className="space-y-3">
                {[
                  "Schedule cardiology consultation",
                  "Perform lipid panel blood work",
                  "Monitor blood pressure regularly",
                  "Implement dietary changes",
                ].map((action, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-[#90BE6D] font-bold">✓</span>
                    <span className="text-foreground/70">{action}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary to-[#90BE6D]">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Healthcare?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join healthcare providers using the Prevention Spine to detect risks early and improve patient outcomes.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90">
            Get Started Today <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/50 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-foreground/70">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex items-center justify-between">
            <p className="text-foreground/60 text-sm">© 2026 Prevention Spine. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                Twitter
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
