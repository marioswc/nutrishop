import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const FEATURED_PRODUCT = {
  id: 1,
  name: "Gold Standard 100% Whey (5 lb)",
  subtitle: "24g protein · 5.5g BCAAs per serving",
  price: "$74.99",
  image: "/images/products/protein-whey-gold.jpg",
  alt: "Optimum Nutrition Gold Standard 100% Whey Protein",
};

function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="rounded-2xl sm:rounded-3xl bg-primary text-light px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 shadow-sm"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="md:col-span-7 flex flex-col items-start gap-4 sm:gap-5">
          <h1
            id="hero-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-light leading-[1.08]"
          >
            Performance starts with nutrition
          </h1>

          <p className="text-btn-secondary text-sm sm:text-base lg:text-lg max-w-lg leading-relaxed">
            Protein, creatine and essential supplements to support your
            training.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 bg-secondary text-main font-display font-bold text-sm sm:text-base px-6 py-3 rounded-xl hover:brightness-95 transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            >
              <span>Browse products</span>
              <ArrowDownRight
                className="size-4.5 shrink-0"
                strokeWidth={2.25}
                aria-hidden="true"
              />
            </a>

            <p className="text-xs sm:text-sm text-btn-secondary tabular-nums">
              96+ curated products · 6 categories
            </p>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center md:justify-end">
          <Link
            to={`/products/${FEATURED_PRODUCT.id}`}
            aria-label={`View featured product: ${FEATURED_PRODUCT.name}`}
            className="group block w-full max-w-64 sm:max-w-72 md:max-w-68 lg:max-w-76 bg-cards rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-btn-secondary text-main text-[11px] font-semibold">
                Best Seller
              </span>
              <span className="font-display text-sm font-bold text-main tabular-nums">
                {FEATURED_PRODUCT.price}
              </span>
            </div>

            <div className="aspect-square w-full overflow-hidden rounded-xl bg-cards flex items-center justify-center p-2">
              <img
                src={FEATURED_PRODUCT.image}
                alt={FEATURED_PRODUCT.alt}
                width={600}
                height={600}
                decoding="async"
                draggable="false"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
              />
            </div>

            <div className="mt-2 pt-2.5 border-t border-border/70 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-main leading-snug line-clamp-1">
                  {FEATURED_PRODUCT.name}
                </p>
                <p className="text-xs text-help mt-0.5">
                  {FEATURED_PRODUCT.subtitle}
                </p>
              </div>
              <span className="shrink-0 size-7 rounded-lg bg-btn-secondary text-main inline-flex items-center justify-center group-hover:bg-secondary transition-colors">
                <ArrowUpRight
                  className="size-4"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
