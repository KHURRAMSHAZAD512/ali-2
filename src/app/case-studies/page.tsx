import CaseCard from "@/components/CaseCard"

export default function CaseStudies() {
  const cases = [
    { name: "Retail Optimization", summary: "Reduced costs by 18% using process automation" },
    { name: "Market Entry — SEA", summary: "Launched product in 3 countries within 6 months" },
    { name: "Cloud Transformation", summary: "Migrated core systems to cloud with 30% cost saving" },
  ]
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl text-primary font-bold text-center mb-8">Case Studies</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {cases.map(c => <CaseCard key={c.name} name={c.name} summary={c.summary} />)}
        </div>
      </div>
    </section>
  )
}
