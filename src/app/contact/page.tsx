export default function Contact() {
  return (
    <section className="max-w-lg mx-auto p-8 text-center">
      <h1 className="text-3xl font-semibold text-emerald-700 mb-4">Get in Touch</h1>
      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-emerald-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <input
          type="email"
          placeholder="Email"
          className="border border-emerald-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <textarea
          placeholder="Message"
          rows={4}
          className="border border-emerald-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button className="bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
