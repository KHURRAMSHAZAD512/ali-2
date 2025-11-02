"use client"

export default function Team() {
  const members = [
    { 
      name: "Mali", 
      role: "Partner", 
      image: "/azam.jpg" 
    },
    { 
      name: "", 
      role: "Engagement Manager", 
      image: "/khurram.jpg" 
    },
    { 
      name: "Leila Chen", 
      role: "Data Scientist", 
      image: "/fasal.jpg" 
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-[#0a0f1a] dark:to-[#041427]">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl text-primary font-bold mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {members.map((m) => (
            <div 
              key={m.name} 
              className="bg-white dark:bg-[#041427] rounded-2xl shadow-xl p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <img 
                src={m.image} 
                alt={m.name} 
                className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-primary shadow-md"
              />
              <h3 className="text-xl font-semibold text-primary">{m.name}</h3>
              <p className="text-gray-600 dark:text-gray-300">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
