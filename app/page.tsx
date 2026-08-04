const works = [
  {
    index: "01",
    title: "The Shape of Echoes",
    cn: "回声的形状",
    year: "2025",
    format: "Stage work · 52 min",
    image:
      "https://images.unsplash.com/photo-1711565375483-be625c9bd023?auto=format&fit=crop&fm=jpg&q=88&w=2200",
    alt: "Two contemporary dancers in a sculptural lift on a dark stage",
    position: "center 44%",
  },
  {
    index: "02",
    title: "Tidal Bones",
    cn: "潮汐之骨",
    year: "2024",
    format: "Solo · 28 min",
    image:
      "https://images.unsplash.com/photo-1640217172525-c9347c65f40a?auto=format&fit=crop&fm=jpg&q=88&w=1800",
    alt: "A contemporary dancer balances close to the floor under stage light",
    position: "center 42%",
  },
  {
    index: "03",
    title: "A Room Without Corners",
    cn: "无角之室",
    year: "2023",
    format: "Ensemble · 45 min",
    image:
      "https://images.unsplash.com/photo-1560088224-0c3807b8089e?auto=format&fit=crop&fm=jpg&q=88&w=2200",
    alt: "An ensemble of dancers interacts with geometric frames on stage",
    position: "center 52%",
  },
];

const services = [
  ["舞台作品", "Stage Creation", "从概念、身体研究到完整剧场作品"],
  ["动作导演", "Movement Direction", "为戏剧、影像与时尚建立身体语言"],
  ["驻地共创", "Residency", "与跨学科艺术家展开场域式创作"],
  ["工作坊", "Workshop", "面向专业舞者与创作者的身体研究"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Jingwen 首页">
          JINGWEN<span>®</span>
        </a>
        <nav aria-label="主导航">
          <a href="#works">作品</a>
          <a href="#practice">方法</a>
          <a href="#about">关于</a>
          <a className="nav-contact" href="#contact">
            合作联系 ↗
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-kicker">
          <span>Contemporary Choreographer</span>
          <span>Based in China · Working Worldwide</span>
        </div>
        <div className="hero-title-wrap">
          <p className="eyebrow">CHOREOGRAPHY · MOVEMENT · PRESENCE</p>
          <h1 id="hero-title">JINGWEN</h1>
          <p className="hero-cn">舞蹈编导 / 动作导演</p>
        </div>
        <a className="scroll-cue" href="#works" aria-label="向下浏览精选作品">
          <span>EXPLORE</span>
          <i />
        </a>
      </section>

      <section className="intro" aria-label="艺术宣言">
        <p className="section-label">01 / ARTIST STATEMENT</p>
        <div className="intro-copy">
          <p>
            我把身体视为一座不断改写的档案——
            <span>它记住欲望、时间，以及那些无法被语言说出的事。</span>
          </p>
          <p className="intro-en">
            I choreograph the space between impulse and memory, creating work
            where movement becomes a form of radical attention.
          </p>
        </div>
      </section>

      <section className="works" id="works" aria-labelledby="works-title">
        <div className="section-head">
          <p className="section-label">02 / SELECTED WORKS</p>
          <h2 id="works-title">作品精选</h2>
          <p>身体不解释。身体发生。</p>
        </div>

        <div className="work-grid">
          {works.map((work) => (
            <article className="work-card" key={work.index}>
              <div className="work-image-wrap">
                <img
                  className="work-image"
                  src={work.image}
                  alt={work.alt}
                  style={{ objectPosition: work.position }}
                />
                <span className="work-index">{work.index}</span>
                <span className="view-work">VIEW WORK ↗</span>
              </div>
              <div className="work-meta">
                <div>
                  <h3>{work.title}</h3>
                  <p>{work.cn}</p>
                </div>
                <div className="work-details">
                  <span>{work.year}</span>
                  <span>{work.format}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="practice" id="practice" aria-labelledby="practice-title">
        <div className="practice-orbit" aria-hidden="true">
          <span>BODY</span>
          <span>SPACE</span>
          <span>RHYTHM</span>
        </div>
        <div className="practice-content">
          <p className="section-label">03 / PRACTICE</p>
          <h2 id="practice-title">
            编舞不是排列动作，
            <br />
            而是重新组织注意力。
          </h2>
          <div className="practice-note">
            <p>
              Jingwen 的创作从身体感知出发，将即兴、空间构作与视觉叙事交织。
              她关注个体与群体之间微妙的权力关系，也关注安静如何成为一种强度。
            </p>
            <p>
              Her practice moves between theater, film, installation and
              fashion—building precise, sensorial worlds that stay with the
              audience after the body disappears.
            </p>
          </div>
        </div>
      </section>

      <section className="services" id="about" aria-labelledby="services-title">
        <div className="section-head services-head">
          <p className="section-label">04 / COLLABORATION</p>
          <h2 id="services-title">合作方向</h2>
        </div>
        <div className="service-list">
          {services.map(([cn, en, description], index) => (
            <article className="service-row" key={en}>
              <span className="service-number">0{index + 1}</span>
              <h3>{cn}</h3>
              <p className="service-en">{en}</p>
              <p className="service-description">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="quote" aria-label="创作理念">
        <p>“舞蹈发生在动作之前，</p>
        <p>也停留在动作之后。”</p>
        <span>— JINGWEN</span>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <p className="section-label">05 / GET IN TOUCH</p>
        <h2 id="contact-title">
          LET&apos;S MAKE
          <br />
          SOMETHING <em>move.</em>
        </h2>
        <div className="contact-bottom">
          <p>
            现开放 2026–2027 年度舞台委约、动作导演、驻地创作与跨界合作。
          </p>
          <a href="mailto:hello@jingwenchoreo.com">
            hello@jingwenchoreo.com <span>↗</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="wordmark footer-mark" href="#top">
          JINGWEN
        </a>
        <p>CONTEMPORARY CHOREOGRAPHER</p>
        <p>© {new Date().getFullYear()} JINGWEN. ALL RIGHTS RESERVED.</p>
        <p className="credits">
          Photography: <a href="https://unsplash.com/@chatosky">Ariel Salgado</a>,{" "}
          <a href="https://unsplash.com/@mirecarlo">Mire Carlo</a>,{" "}
          <a href="https://unsplash.com/@lucaslaw__">Lucas Law</a> / Unsplash
        </p>
      </footer>
    </main>
  );
}
