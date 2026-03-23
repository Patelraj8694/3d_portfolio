import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="min-h-screen py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-8">
        <SectionHeader
          id="about"
          title="About"
          desc="The profile, working style, and strengths behind the portfolio."
          className="mb-12 md:mb-16 mt-0"
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="border-border bg-card/80 backdrop-blur-sm">
            <CardHeader className="space-y-4">
              <CardTitle className="text-2xl">What I Build</CardTitle>
              <p className="text-base leading-7 text-muted-foreground">
                {config.about.summary}
              </p>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {config.about.focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="rounded-xl border border-border bg-secondary/30 p-5"
                >
                  <h3 className="text-lg font-semibold">{area.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card className="border-border bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Highlights</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {config.about.highlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="rounded-xl border border-border bg-secondary/30 p-4"
                  >
                    <div className="text-2xl font-semibold">{highlight.value}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {highlight.label}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-border bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {config.about.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-xl border border-border bg-secondary/30 p-4"
                  >
                    <div className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {fact.label}
                    </div>
                    <p className="mt-2 text-sm leading-6">{fact.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
