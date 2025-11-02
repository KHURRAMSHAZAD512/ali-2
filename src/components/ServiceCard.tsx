export default function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white dark:bg-[#041427] rounded-2xl p-6 shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{desc}</p>
    </div>
  )
}
