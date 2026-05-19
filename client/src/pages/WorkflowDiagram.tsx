import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Workflow Diagram Page
 * Displays the detailed Prevention Spine workflow diagram with explanations
 */

export default function WorkflowDiagram() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-xl font-bold text-primary">Prevention Spine Workflow</h1>
          <div className="w-20" />
        </div>
      </nav>

      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Complete Workflow Diagram</h1>
            <p className="text-lg text-foreground/70">
              A comprehensive visualization of how the Prevention Spine processes medical imaging data
              to deliver actionable health insights.
            </p>
          </div>

          {/* Diagram */}
          <Card className="p-8 mb-12 border-2 border-primary/20">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663605966571/dm3uK3uYytc7F6w3HdhDdK/workflow-diagram.png"
              alt="Prevention Spine Workflow Diagram"
              className="w-full h-auto rounded-lg"
            />
          </Card>

          {/* Detailed Explanation */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-primary">Input Layer</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Dental X-Rays (Panoramic)</h3>
                  <p className="text-foreground/70">
                    Panoramic radiographs capture the entire dental and jaw structure, revealing
                    calcifications, bone density patterns, and periodontal health indicators.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Retinal Scans (Fundus/OCT)</h3>
                  <p className="text-foreground/70">
                    Fundus photography and optical coherence tomography provide detailed images of
                    the retina and optic nerve, showing vascular health and oxygen saturation.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Other Imaging (Future)</h3>
                  <p className="text-foreground/70">
                    The platform architecture supports expansion to additional imaging modalities
                    as they become integrated into the system.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "#90BE6D" }}>
                AI Analysis Layer
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Dental Analysis</h3>
                  <ul className="text-foreground/70 space-y-1 ml-4">
                    <li>• Calcification detection</li>
                    <li>• Bone density assessment</li>
                    <li>• Ligament evaluation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Retinal Analysis</h3>
                  <ul className="text-foreground/70 space-y-1 ml-4">
                    <li>• Venous oxygen saturation (SO₂)</li>
                    <li>• Hypoxic area detection</li>
                    <li>• Arteriovenous difference measurement</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Other Analysis</h3>
                  <ul className="text-foreground/70 space-y-1 ml-4">
                    <li>• To be confirmed (TBC)</li>
                    <li>• Future modality support</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "#10B981" }}>
                Unified Risk Dashboard
              </h2>
              <p className="text-foreground/70 mb-6">
                All AI-derived insights converge into a single, comprehensive patient dashboard
                displaying risk assessments across multiple health dimensions:
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🟢</span>
                  <div>
                    <h4 className="font-bold">Diabetes Risk</h4>
                    <p className="text-sm text-foreground/60">Based on retinal vascular patterns</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🟡</span>
                  <div>
                    <h4 className="font-bold">CVD Risk</h4>
                    <p className="text-sm text-foreground/60">Based on calcification and vascular health</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔴</span>
                  <div>
                    <h4 className="font-bold">Stroke Risk</h4>
                    <p className="text-sm text-foreground/60">Based on vascular narrowing patterns</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🟢</span>
                  <div>
                    <h4 className="font-bold">Osteoporosis</h4>
                    <p className="text-sm text-foreground/60">Based on bone density assessment</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6" style={{ color: "#F94144" }}>
                Referral Pathways
              </h2>
              <p className="text-foreground/70 mb-6">
                Based on the risk assessment, the system generates targeted referral recommendations
                to appropriate specialists:
              </p>
              <div className="space-y-3">
                {[
                  { specialist: "General Practitioner (GP)", reason: "Overall health coordination" },
                  { specialist: "Ophthalmology", reason: "Retinal and vascular assessment" },
                  { specialist: "Dental Specialist", reason: "Oral and bone health" },
                  { specialist: "Cardiology", reason: "Cardiovascular risk management" },
                  { specialist: "Endocrinology", reason: "Diabetes and metabolic disorders" },
                  { specialist: "Neurology", reason: "Stroke risk assessment" },
                ].map((referral, index) => (
                  <div key={index} className="pb-3 border-b border-border last:border-b-0">
                    <h4 className="font-bold text-sm">{referral.specialist}</h4>
                    <p className="text-sm text-foreground/60">{referral.reason}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Key Benefits */}
          <div className="mt-12 bg-gradient-to-r from-primary/10 to-[#90BE6D]/10 rounded-2xl p-12 border border-primary/20">
            <h2 className="text-3xl font-bold mb-8 text-center">Workflow Benefits</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-3">1x</div>
                <h3 className="font-bold mb-2">Single Patient View</h3>
                <p className="text-foreground/70">
                  All imaging data and AI insights consolidated into one comprehensive dashboard
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-3">3+</div>
                <h3 className="font-bold mb-2">Multiple Modalities</h3>
                <p className="text-foreground/70">
                  Integrates diverse imaging sources for holistic health assessment
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-3">∞</div>
                <h3 className="font-bold mb-2">Scalable Architecture</h3>
                <p className="text-foreground/70">
                  Designed to support future imaging modalities and AI models
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 md:py-20 bg-secondary/30 border-t border-border">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Implement?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Learn how the Prevention Spine can integrate into your healthcare workflow.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-white">
            Contact Our Team
          </Button>
        </div>
      </section>
    </div>
  );
}
