export default function Resume() {
  return (
    <section id="resume" className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-semibold mb-4">Resume</h2>
      <p className="mb-4">Download my resume to see my full experience and education.</p>
      <a
        href="/resume.pdf"
        className="inline-block px-4 py-2 border rounded shadow-sm hover:shadow-md"
        target="_blank"
        rel="noreferrer"
      >
        Download Resume (PDF)
      </a>
    </section>
  );
}
