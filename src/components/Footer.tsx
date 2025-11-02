export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-gray-600 dark:text-gray-300">© {new Date().getFullYear()} Nexora Consulting — All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary" href="#">Privacy</a>
          <a className="text-sm text-gray-600 dark:text-gray-300 hover:text-primary" href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
