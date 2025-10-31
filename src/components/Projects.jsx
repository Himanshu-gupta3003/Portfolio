const projects = [
  {
    id: 1,
    title: "Project Alpha",
    description: "A responsive web app built with React and Vite.",
    img: "/images/project-alpha.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Project Beta",
    description: "An e-commerce UI demo showcasing state management and accessibility.",
    img: "/images/project-beta.jpg",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-semibold mb-6">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
            <a href={p.link} target="_blank" rel="noreferrer">
              <img src={p.img} alt={p.title} className="w-full h-48 object-cover rounded" loading="lazy" />
            </a>
            <h3 className="text-xl font-medium mt-2">{p.title}</h3>
            <p className="text-sm leading-relaxed my-2">{p.description}</p>
            <a href={p.link} className="text-indigo-600 hover:underline text-sm">
              View project →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
