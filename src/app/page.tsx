import Hero from "@/components/Hero"
import ServiceCard from "@/components/ServiceCard"

export default function Home() {
  const services = [
    { title: "Strategy & Operations", desc: "Optimize ops, improve efficiency, and scale quickly." },
    { title: "Market Expansion", desc: "Enter new markets with research-driven plans." },
    { title: "Digital Transformation", desc: "Modernize tech stack & processes for growth." },
  ]
  return (
    <>
      <Hero />
      <section className="section">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-primary mb-8">What We Do</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map(s => <ServiceCard key={s.title} title={s.title} desc={s.desc} />)}
          </div>
        </div>
      </section>
    </>
  )
}
