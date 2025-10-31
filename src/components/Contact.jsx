export default function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-semibold mb-4">Contact</h2>
      <form className="grid gap-3 max-w-xl">
        <label className="flex flex-col">
          <span className="text-sm">Your name</span>
          <input name="name" required className="mt-1 p-2 border rounded" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm">Email</span>
          <input type="email" name="email" required className="mt-1 p-2 border rounded" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm">Message</span>
          <textarea name="message" rows={5} required className="mt-1 p-2 border rounded" />
        </label>
        <button type="submit" className="w-40 px-4 py-2 bg-indigo-600 text-white rounded">
          Send message
        </button>
      </form>
    </section>
  );
}
