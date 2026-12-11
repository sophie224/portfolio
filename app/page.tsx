import Image from "next/image";
import ModeToggle from "@/components/ModeToggle";
import MigrationSlider from "@/components/MigrationSlider";
import PerfBadge from "@/components/PerfBadge";
import GeoLinkCard from "@/components/GeoLinkCard";
import SiteIllustration from "@/components/SiteIllustration";
import kidPhoto from "@/public/little-sophiko.jpg";
import skillgapShot from "@/public/skillgap.jpg";
import jobTrackerShot from "@/public/job-tracker.jpg";

const EMAIL = "sophie.pkhikidze@gmail.com";
const GITHUB = "https://github.com/sophie224";
const LINKEDIN = "https://www.linkedin.com/in/sophikopkhikidze/";

export default function Home() {
  return (
    <>
      {/* hover duotone for the childhood photo: navy shadows, soft red mids */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="duo" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.03 0.72 0.93 0.97" />
            <feFuncG type="table" tableValues="0.15 0.30 0.70 0.95" />
            <feFuncB type="table" tableValues="0.27 0.33 0.68 0.93" />
          </feComponentTransfer>
        </filter>
      </svg>

      <header>
        <div className="wrap bar">
          <a className="logo" href="#top">
            SOPHIKO<small>front-end studio of one</small>
          </a>
          <nav>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#rewrite">The big rewrite</a>
            <a href="#path">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="toggles">
            <ModeToggle />
          </div>
        </div>
      </header>

      <main id="top">
        <div className="wrap hero">
          <div>
            <p className="intro">
              Hi, I&apos;m <b>Sophiko Pkhikidze</b>{" "}
              <span className="wave" aria-hidden="true">👋</span>
            </p>
            <h1 className="headline">
              <span>Front-end that makes people smile</span> <span className="hand">from Tbilisi</span>
            </h1>
            <p className="lede">
              Senior front-end developer, 7+ years in React, Next.js and TypeScript. I helped rewrite a betting
              platform from Angular to React and Next.js, and I still get excited when a button feels nice to press.
            </p>
            <div className="cta">
              <a className="btn primary" href="#work">
                <span>See my work</span> <span aria-hidden="true">↘</span>
              </a>
              <a className="btn ghost rec-only" href="#contact">Get in touch</a>
              <a className="btn ghost eng-only" href={GITHUB} target="_blank" rel="noopener">Read my code on GitHub</a>
            </div>
          </div>

          <div className="photo-wrap">
            <div className="sunburst" />
            <div className="arch">
              <Image
                src={kidPhoto}
                alt="Sophiko as a child, at a laptop, mouth open in surprise"
                fill
                priority
                quality={55}
                placeholder="blur"
                sizes="(max-width: 900px) 90vw, 460px"
              />
            </div>
            <div className="bubble">
              wait… why is the div <code>not centered?!</code>
            </div>
            <div className="badge" aria-hidden="true">
              <svg viewBox="0 0 118 118">
                <defs>
                  <path id="c" d="M59,59 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#c">DEBUGGING SINCE CHILDHOOD · </textPath>
                </text>
              </svg>
              <b>✺</b>
            </div>
            <p className="caption">
              me, about 8,
              <br />
              finding my first bug
            </p>
            <svg className="flower" style={{ left: "-8%", bottom: "6%", width: 70 }} viewBox="0 0 100 100" aria-hidden="true">
              <path d="M50 0c8 20 8 30 0 50C42 30 42 20 50 0zm0 100c-8-20-8-30 0-50 8 20 8 30 0 50zM0 50c20-8 30-8 50 0-20 8-30 8-50 0zm100 0c-20 8-30 8-50 0 20-8 30-8 50 0zM15 15c18 8 25 15 35 35C30 40 23 33 15 15zm70 70c-18-8-25-15-35-35 20 10 27 17 35 35zM85 15c-8 18-15 25-35 35 10-20 17-27 35-35zM15 85c8-18 15-25 35-35-10 20-17 27-35 35z" />
            </svg>
          </div>
        </div>

        <div className="wrap" id="about">
          <div className="about">
            <div>
              <h2>Hi, I&apos;m Sophiko</h2>
              <h3>Senior front-end developer, part engineer, part entertainer</h3>
              <p>
                I spent five years at Adjarabet building the parts of a betting platform where a bug costs real
                money: deposits, withdrawals, registration. On the side I made campaign sites for Radio Free
                Europe. Now I build my own tools, mostly for people looking for their next job.
              </p>
            </div>
            <div>
              <div className="receipt rec-only">
                <h4>SOPHIKO PKHIKIDZE</h4>
                <div className="c">receipt for one developer</div>
                <div className="row"><span>Years shipping UI</span><b>7+</b></div>
                <div className="row"><span>Framework rewrites</span><b>1</b></div>
                <div className="row"><span>React · Next.js · TS</span><b>✓✓✓</b></div>
                <div className="row"><span>Markets</span><b>🇬🇪 🇦🇲</b></div>
                <div className="row"><span>Remote track record</span><b>5+ yrs</b></div>
                <div className="row"><span>Bad jokes</span><b>included</b></div>
                <div className="total"><span>Available</span><span>now</span></div>
                <div className="stamp">REMOTE · EU OK</div>
              </div>
              <ul className="skills eng-only">
                <li><span className="ic">🔁</span><div><b>Framework migrations</b><span>Phased Angular → React/Next.js, one piece at a time</span></div></li>
                <li><span className="ic">🧩</span><div><b>Component libraries</b><span>Design systems that make the next feature cheaper</span></div></li>
                <li><span className="ic">💸</span><div><b>Money flows</b><span>Payments, KYC registration, transaction history</span></div></li>
                <li><span className="ic">🌍</span><div><b>Localization</b><span>i18n and compliance for regulated markets</span></div></li>
                <li><span className="ic">⚡</span><div><b>Performance</b><span>Code splitting, render profiling, Core Web Vitals</span></div></li>
              </ul>
            </div>
          </div>
        </div>

        <section id="work">
          <div className="wrap">
            <div className="works">
              <div className="works-head">
                <h2>Selected work</h2>
                <a href={GITHUB} target="_blank" rel="noopener">All my repos on GitHub ↗</a>
              </div>
              <div className="cards">
                <GeoLinkCard className="card featured">
                  <span className="kind">Production platform · Adjarabet (Flutter Entertainment) · 2021–2026</span>
                  <h3>Adjarabet.com &amp; Adjarabet.am</h3>
                  <p>The #1 online gaming platform in Georgia and Armenia. I helped rewrite it from Angular to React and Next.js, and built deposits, withdrawals, registration and account management.</p>
                  <div className="shots">
                    <SiteIllustration domain="adjarabet.com" langs="KA" />
                    <SiteIllustration domain="adjarabet.am" langs="HY" />
                  </div>
                  <div className="stack"><span>React</span><span>Next.js</span><span>TypeScript</span><span>Angular</span><span>React Query</span><span>i18n</span></div>
                </GeoLinkCard>
                <a className="card wide" href="https://skillgap-alpha.vercel.app" target="_blank" rel="noopener">
                  <span className="kind">Web app · Career tools</span>
                  <h3>SkillGap</h3>
                  <span className="demo">▶ Try the live demo, no sign-up</span>
                  <p>Paste a job posting, see which skills you&apos;re missing, and get a week-by-week learning plan to close the gap.</p>
                  <div className="shot">
                    <Image src={skillgapShot} alt="SkillGap dashboard with a radar chart of skills and an 81% match score" sizes="(max-width: 900px) 90vw, 540px" />
                  </div>
                  <div className="stack"><span>React</span><span>TypeScript</span><span>Tailwind</span><span>Supabase</span></div>
                  <span className="go" aria-hidden="true">↗</span>
                </a>
                <a className="card wide" href="https://sophie-job-tracker.vercel.app" target="_blank" rel="noopener">
                  <span className="kind">Web app · Productivity</span>
                  <h3>Job Tracker</h3>
                  <span className="demo">▶ Try the live demo, no sign-up</span>
                  <p>Every application in one place: a pipeline dashboard, a drag-and-drop board, interview reminders and a demo account.</p>
                  <div className="shot">
                    <Image src={jobTrackerShot} alt="Job Tracker dashboard showing applications by status" sizes="(max-width: 900px) 90vw, 540px" />
                  </div>
                  <div className="stack"><span>React</span><span>Vite</span><span>Supabase</span><span>Tailwind</span><span>Recharts</span><span>dnd-kit</span></div>
                  <span className="go" aria-hidden="true">↗</span>
                </a>
                <div className="card empty">
                  <h3>Your project here?</h3>
                  <p>I&apos;m free for the next one.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap" id="rewrite">
          <div className="migrate">
            <h2>The big rewrite</h2>
            <p className="sub">
              At Adjarabet we moved the whole platform from Angular to React and Next.js, one piece at a
              time. Drag the slider to run the migration yourself.
            </p>
            <MigrationSlider />
          </div>
        </div>

        <section id="path">
          <div className="wrap split">
            <div>
              <h2>By the numbers</h2>
              <div className="nums">
                <div className="num"><b>7+</b><span>years of front-end</span></div>
                <div className="num"><b>5</b><span>teams and clients</span></div>
                <div className="num"><b>2</b><span>countries&apos; regulations</span></div>
                <div className="num"><b>2.5</b><span>years of React &amp; Next.js in production</span></div>
              </div>
            </div>
            <div>
              <h2>How I got here</h2>
              <ol className="tl">
                <li>
                  <span className="yr">2021</span>
                  <div>
                    <h3>Adjarabet · Flutter Entertainment</h3>
                    <div className="where">Full-time · Tbilisi · until Apr 2026</div>
                    <ul className="eng-only">
                      <li>Angular → React/Next.js rewrite of the production platform</li>
                      <li>Deposits, withdrawals, registration, account management</li>
                      <li>Reusable component library</li>
                    </ul>
                  </div>
                </li>
                <li><span className="yr">2020</span><div><h3>GIPA</h3><div className="where">Freelance · landing pages for national events</div></div></li>
                <li><span className="yr">2019</span><div><h3>Radio Free Europe / Radio Liberty</h3><div className="where">Remote freelance · until May 2025</div></div></li>
                <li><span className="yr">2018</span><div><h3>Multi Task</h3><div className="where">Full-time · three large iGaming products</div></div></li>
                <li><span className="yr">2017</span><div><h3>Geolab</h3><div className="where">First commercial HTML, CSS and JS</div></div></li>
                <li><span className="yr">2015</span><div><h3>Tbilisi State University</h3><div className="where">BSc in Computer Science · 2015–2019</div></div></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="contact">
              <p className="big">
                <span>Let&apos;s build</span>
                <span className="hand">something fun!</span>
              </p>
              <svg className="sun" viewBox="0 0 150 150" aria-hidden="true">
                <g className="rays" strokeWidth="6" strokeLinecap="round">
                  <line x1="75" y1="4" x2="75" y2="22" /><line x1="75" y1="128" x2="75" y2="146" />
                  <line x1="4" y1="75" x2="22" y2="75" /><line x1="128" y1="75" x2="146" y2="75" />
                  <line x1="25" y1="25" x2="37" y2="37" /><line x1="113" y1="113" x2="125" y2="125" />
                  <line x1="125" y1="25" x2="113" y2="37" /><line x1="37" y1="113" x2="25" y2="125" />
                </g>
                <circle className="face" cx="75" cy="75" r="40" />
                <circle className="feat" cx="62" cy="70" r="4" />
                <circle className="feat" cx="88" cy="70" r="4" />
                <path className="feat" d="M60 86q15 14 30 0" strokeWidth="4" fill="none" strokeLinecap="round" style={{ fill: "none" }} />
              </svg>
              <div className="contact-card">
                <h3>Got a role in mind?</h3>
                <p>Open to remote work with EU teams, and to hybrid or on-site roles.</p>
                <div className="cta">
                  <a className="btn" href={`mailto:${EMAIL}`}>Email me</a>
                  <a className="btn rec-only" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
                  <a className="btn eng-only" href={GITHUB} target="_blank" rel="noopener">GitHub</a>
                </div>
              </div>
            </div>
            <div className="links">
              <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span>📍 Tbilisi, Georgia</span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">Made in Tbilisi with too much blue and exactly enough coffee.</div>
      </footer>
      <PerfBadge />
    </>
  );
}
