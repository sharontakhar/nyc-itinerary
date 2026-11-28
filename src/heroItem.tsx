import tree from "./assets/festive_tree.png"

export const heroItem = () => {
    return (
        <section className="hero">
            <h3>✳   Your winter city guide  </h3>
            <h1 id="hero-title" className="hero__title">New York, wrapped in winter.</h1>
            <p className="hero__subtitle" >
                A little bit of magic, a lot of good food, and five days to fall in love with the city.
            </p>
            <div className="trip-meta">
                <p className="trip-meta__details">
                    <span className="trip-meta__item">
                        <span aria-hidden="true">◷</span>

                        <span>
                            <time dateTime="2026-11-30">30 NOV</time>
                            {" – "}
                            <time dateTime="2026-12-05">5 DEC 2026</time>
                        </span>
                    </span>

                    <span className="hero__divider" aria-hidden="true" />

                    <span className="trip-meta__item">
                        <span aria-hidden="true">⌖</span>
                        <span>MANHATTAN &amp; BROOKLYN</span>
                    </span>
                </p>
            </div>
            <img src={tree} className="art" width="170" height="179" alt="" />
        </section>
    )
}