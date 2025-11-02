import ServiceCard from "@/components/ServiceCard"
export default function Services() {
  const items = [
    { title: "Corporate Strategy", desc: "Long-term planning, M&A advisory and board-level support." },
    { title: "Operational Excellence", desc: "Process redesign, cost optimization and KPIs." },
    { title: "Tech Strategy", desc: "Cloud migration, SaaS architecture and data strategy." }
  ]
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl text-primary font-bold text-center mb-8">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(i => <ServiceCard key={i.title} title={i.title} desc={i.desc} />)}
        </div>
      </div>
    </section>
  )
}
