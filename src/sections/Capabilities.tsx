const capabilities = [
  "Cloud & Platform Engineering",
  "DevSecOps & Secure Automation",
  "Security Architecture",
  "AI & MLOps Infrastructure",
  "Distributed Systems Engineering",
];

export function Capabilities() {
  return (
    <section className="px-6 py-24 max-w-6xl mx-auto">
      <h2 className="text-3xl font-semibold mb-8">Capabilities</h2>

      <ul className="grid md:grid-cols-2 gap-6 text-neutral-400">
        {capabilities.map((item) => (
          <li
            key={item}
            className="border border-neutral-800 p-6 rounded-md"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}