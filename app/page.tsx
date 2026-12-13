const collections = [
    {
        number: "01",
        name: "Necklaces",
        description: "Pendants and considered everyday chains.",
    },
    {
        number: "02",
        name: "Earrings",
        description: "Subtle details and distinctive silhouettes.",
    },
    {
        number: "03",
        name: "Rings",
        description: "Timeless pieces for everyday expression.",
    },
    {
        number: "04",
        name: "Bracelets",
        description: "Refined finishing touches.",
    },
];

export default function Home() {
    return (
        <>
            <div className="bg-espresso px-4 py-2 text-center text-ivory">
                <p className="text-[10px] tracking-[0.16em] sm:text-xs">
                    A CONSIDERED COLLECTION OF JEWELRY FOR EVERY DAY
                </p>
            </div>

            <header className="border-b border-stone">
                <nav
                    aria-label="Main navigation"
                    className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 py-5 sm:px-8"
                >
                    <div className="hidden items-center gap-8 md:flex">
                        <a
                            href="#collections"
                            className="text-xs tracking-wide transition-colors hover:text-muted"
                        >
                            Collections
                        </a>

                        <a
                            href="#about"
                            className="text-xs tracking-wide transition-colors hover:text-muted"
                        >
                            Our story
                        </a>
                    </div>

                    <a
                        href="#top"
                        aria-label="AUREL home"
                        className="justify-self-start font-display text-3xl tracking-[0.16em] md:justify-self-center"
                    >
                        AUREL
                    </a>

                    <a
                        href="#collections"
                        className="justify-self-end text-xs tracking-wide underline-offset-4 transition-colors hover:text-muted hover:underline"
                    >
                        Explore
                    </a>
                </nav>
            </header>

            <main id="top">
                <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                    <div className="max-w-xl">
                        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
                            The AUREL collection
                        </p>

                        <h1 className="mt-7 font-display text-5xl font-normal leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                            The art of <span className="italic">everyday</span>{" "}
                            elegance.
                        </h1>

                        <p className="mt-7 max-w-md text-base leading-8 text-muted">
                            A considered collection of jewelry, thoughtfully
                            selected for the details that make it yours.
                        </p>

                        <a
                            href="#collections"
                            className="mt-9 inline-flex min-h-12 items-center justify-center bg-espresso px-7 text-xs font-medium tracking-[0.12em] text-white transition-colors hover:bg-hover focus-visible:outline-offset-4"
                        >
                            DISCOVER THE COLLECTION
                        </a>
                    </div>

                    <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden bg-sand p-8 sm:min-h-[480px]">
                        <div className="absolute inset-5 border border-champagne/60" />

                        <div className="relative flex max-w-sm flex-col items-center text-center">
                            <p className="text-xs tracking-[0.32em] text-muted">
                                A U R E L
                            </p>

                            <div className="my-8 h-px w-16 bg-champagne" />

                            <p className="font-display text-4xl leading-tight sm:text-5xl">
                                Timeless pieces,
                                <span className="block italic">
                                    thoughtfully chosen.
                                </span>
                            </p>

                            <p className="mt-8 text-[10px] tracking-[0.24em] text-muted">
                                JEWELRY · TIMELESS BY DESIGN
                            </p>
                        </div>
                    </div>
                </section>

                <section
                    id="collections"
                    aria-labelledby="collections-heading"
                    className="border-y border-stone bg-surface"
                >
                    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
                        <div className="mb-12 max-w-xl">
                            <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                                Explore AUREL
                            </p>

                            <h2
                                id="collections-heading"
                                className="mt-4 font-display text-4xl font-normal sm:text-5xl"
                            >
                                The collections
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-muted">
                                Discover carefully selected pieces across our
                                essential jewelry collections.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {collections.map((collection) => (
                                <article
                                    key={collection.number}
                                    className="border border-stone bg-ivory p-6 sm:p-7"
                                >
                                    <p className="text-[11px] tracking-[0.16em] text-muted">
                                        {collection.number}
                                    </p>

                                    <h3 className="mt-10 font-display text-3xl">
                                        {collection.name}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-muted">
                                        {collection.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section
                    id="about"
                    className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-32"
                >
                    <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                        The AUREL philosophy
                    </p>

                    <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
                        Beauty in the details.
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-muted">
                        We believe jewelry should feel personal. AUREL brings
                        together considered pieces selected for their design,
                        materials and enduring appeal.
                    </p>
                </section>
            </main>

            <footer className="border-t border-stone bg-espresso px-5 py-10 text-ivory sm:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
                    <p className="font-display text-2xl tracking-[0.16em]">
                        AUREL
                    </p>

                    <p className="text-xs tracking-wide text-ivory/70">
                        JEWELRY · TIMELESS BY DESIGN
                    </p>

                    <p className="text-xs text-ivory/70">© AUREL</p>
                </div>
            </footer>
        </>
    );
}
