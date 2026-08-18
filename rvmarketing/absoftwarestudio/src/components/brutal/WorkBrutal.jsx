import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { findLocalShot } from '../localShot';

// A short cut of live work; the filterable catalogue lives on /case-studies.
const featured = [
  { name: 'OakNorth', desc: 'Digital lending and banking platform', url: 'https://www.oaknorth.co.uk/', tag: 'Finance', place: 'UK' },
  { name: 'Serhant', desc: 'Luxury real-estate platform and media brand', url: 'https://serhant.com/', tag: 'Real Estate', place: 'US' },
  { name: 'Motel Rocks', desc: "Women's fashion e-commerce at volume", url: 'https://www.motelrocks.com/', tag: 'E-commerce', place: 'UK' },
  { name: 'Goli', desc: 'High-throughput supplements storefront', url: 'https://goli.com/', tag: 'Shopify', place: 'US' },
  { name: 'Appreciate Wealth', desc: 'Wealth management and investing platform', url: 'https://appreciatewealth.com/', tag: 'Fintech', place: 'IN' }
];

function Shot({ url, name }) {
  const localSrc = useMemo(() => findLocalShot(url, name), [url, name]);
  const [failed, setFailed] = useState(false);

  if (!localSrc || failed) {
    return (
      <div className="b-hatch flex h-full w-full items-center justify-center bg-paper p-4 text-center">
        <span className="b-display text-2xl text-ink">{name}</span>
      </div>
    );
  }
  return (
    <img
      src={localSrc}
      alt={`${name} website`}
      className="h-full w-full object-cover object-top grayscale transition duration-300 group-hover:grayscale-0"
      loading="lazy"
      decoding="async"
      width="480"
      height="320"
      onError={() => setFailed(true)}
    />
  );
}

function WorkBrutal() {
  return (
    <section id="work" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-b-2 border-ink px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] xl:px-12">
          <div>
            <p className="b-label text-blaze">[ 04 / SELECTED WORK ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              Live. Public.
              <br />
              Still running.
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-ink/70 lg:text-right">
            Five of four and a half thousand. Every one of these is a URL you can
            open right now — no mockups, no concept work.
          </p>
        </div>

        <div className="grid gap-px bg-ink md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-paper transition-colors hover:bg-ink"
            >
              <div className="relative h-[240px] overflow-hidden border-b-2 border-ink bg-paper">
                <Shot url={project.url} name={project.name} />
                <span className="b-label absolute left-0 top-0 border-b-2 border-r-2 border-ink bg-volt px-3 py-2 text-ink">
                  {project.tag}
                </span>
              </div>

              <div className="flex flex-1 items-start justify-between gap-4 px-6 py-7">
                <div className="min-w-0">
                  <h3 className="b-display text-3xl leading-none text-ink transition-colors group-hover:text-paper">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-ink/60 transition-colors group-hover:text-paper/70">
                    {project.desc}
                  </p>
                </div>
                <span className="b-label flex flex-shrink-0 items-center gap-1.5 text-ink/40 transition-colors group-hover:text-volt">
                  {project.place}
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          ))}

          <Link
            to="/case-studies"
            className="group flex min-h-[240px] flex-col justify-between bg-ink px-6 py-7 transition-colors hover:bg-blaze"
          >
            <p className="b-label text-volt transition-colors group-hover:text-ink">The rest of it</p>
            <div>
              <p className="b-display text-4xl leading-[0.9] text-paper transition-colors group-hover:text-ink">
                All case
                <br />
                studies
              </p>
              <span className="b-label mt-6 inline-flex items-center gap-2 text-paper/60 transition-colors group-hover:text-ink">
                Filter by tech, industry or platform
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WorkBrutal;
