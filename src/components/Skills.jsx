const skills = ["React", "JavaScript (ES6+)", "HTML & CSS", "Tailwind CSS", "Vite", "Git", "Responsive Design"];

export default function Skills() {
  return (
    <section id="skills" className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-semibold mb-4">Skills</h2>
      <ul className="flex flex-wrap gap-3">
        {skills.map((s) => (
          <li key={s} className="px-3 py-1 rounded bg-gray-100 text-sm">
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
