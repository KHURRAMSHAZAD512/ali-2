export default function ContactForm() {
  return (
    <form className="max-w-2xl mx-auto grid gap-4">
      <input className="p-3 rounded-md border" placeholder="Full name" required />
      <input className="p-3 rounded-md border" type="email" placeholder="Email" required />
      <input className="p-3 rounded-md border" placeholder="Company" />
      <textarea className="p-3 rounded-md border" rows={5} placeholder="How can we help?" />
      <button className="btn btn-primary">Send Request</button>
    </form>
  )
}
