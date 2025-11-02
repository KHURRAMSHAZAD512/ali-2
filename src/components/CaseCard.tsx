export default function CaseCard({ name, summary }: { name: string; summary: string }) {
  return (
    <div className="bg-white dark:bg-[#041427] rounded-2xl p-6 shadow-lg hover:shadow-2xl transition transform hover:scale-105">
      <h4 className="text-lg font-semibold text-primary">{name}</h4>
      <p className="text-gray-600 dark:text-gray-300 mt-2">{summary}</p>
      <div className="mt-4">
        <a className="text-sm text-primary hover:underline" href="#">Read Case</a>
      </div>
    </div>
  )
}
