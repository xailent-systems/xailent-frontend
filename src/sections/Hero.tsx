import { site } from "../content/site";

export function Hero() {
  return (
    <section className="px-6 py-32 max-w-6xl mx-auto">
      <h1 className="text-5xl font-semibold leading-tight">
        {site.tagline}
      </h1>

      <p className="mt-6 text-lg text-neutral-400 max-w-3xl">
        {site.description}
      </p>

      <div className="mt-10 flex gap-4">
        <button className="px-6 py-3 bg-white text-black rounded-md">
          Talk to an Architect
        </button>
        <button className="px-6 py-3 border border-neutral-700 rounded-md">
          Explore Capabilities
        </button>
      </div>
    </section>
  );
}