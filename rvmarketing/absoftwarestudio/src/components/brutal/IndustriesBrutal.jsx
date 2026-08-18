import { Link } from 'react-router-dom';
import { solutions, solutionCategories } from '../../data/solutions';

// Industry platforms we have already built once. Titles come from the same
// catalogue that powers /solutions, grouped by its real categories.
const groups = solutionCategories
  .filter((c) => c !== 'All')
  .map((category) => ({
    category,
    items: solutions.filter((s) => s.category === category).map((s) => s.title)
  }))
  .filter((g) => g.items.length > 0);

function IndustriesBrutal() {
  return (
    <section id="solutions" className="border-b-2 border-ink bg-blaze">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-b-2 border-ink px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] xl:px-12">
          <div>
            <p className="b-label text-ink/60">[ 03 / INDUSTRY PLATFORMS ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              Built once
              <br />
              already.
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-ink/75 lg:text-right">
            {solutions.length} industry platforms we have shipped before — so the second
            build starts from a working blueprint instead of a blank editor.
          </p>
        </div>

        <div className="grid gap-px bg-ink lg:grid-cols-5">
          {groups.map((group) => (
            <div key={group.category} className="bg-blaze px-5 py-9 xl:px-7">
              <p className="b-display text-lg leading-tight text-ink">{group.category}</p>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((title) => (
                  <li key={title} className="text-sm font-medium leading-6 text-ink/80">
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-5 border-t-2 border-ink bg-ink px-5 py-7 sm:px-8 xl:px-12">
          <p className="b-label text-paper/60">
            Nothing here matches? We build the one that does.
          </p>
          <Link
            to="/solutions"
            className="b-btn border-volt bg-volt text-ink hover:border-paper hover:bg-paper"
          >
            All industry solutions →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default IndustriesBrutal;
