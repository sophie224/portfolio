import Image from "next/image";
import ModeToggle from "@/components/ModeToggle";
import MigrationSlider from "@/components/MigrationSlider";
import PerfBadge from "@/components/PerfBadge";
import GeoLinkCard from "@/components/GeoLinkCard";
import AdjarabetMocks from "@/components/AdjarabetMocks";
import MobileMenu from "@/components/MobileMenu";
import kidPhoto from "@/public/little-sophiko-studio.jpg";
import skillgapShot from "@/public/skillgap.jpg";
import jobTrackerShot from "@/public/job-tracker.jpg";

const EMAIL = "sophie.pkhikidze@gmail.com";
const GITHUB = "https://github.com/sophie224";
const LINKEDIN = "https://www.linkedin.com/in/sophikopkhikidze/";
const CV = "/Sophiko-Pkhikidze-CV.pdf";

const SECTIONS = [
  { href: "#work", label: "Work" },
  { href: "#rewrite", label: "The big rewrite" },
  { href: "#about", label: "About" },
  { href: "#path", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <main id="top">
        <section className="hero">
          <div className="wrap">
            <header className="bar">
              <a className="logo" href="#top">Sophiko</a>
              <nav className="links" aria-label="Sections">
                {SECTIONS.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}
              </nav>
              <ModeToggle />
              <MobileMenu links={SECTIONS} cv={CV} />
            </header>

            <div className="stage">
              {/* the half ring is a smile, and it cups the photo */}
              <svg viewBox="0 0 688 584" aria-hidden="true">
                <defs>
                  <linearGradient id="smile-ring" x1="0" x2="0" y1="240" y2="584" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#D8D1FA" />
                    <stop offset=".4" stopColor="#AEA2EE" />
                    <stop offset=".75" stopColor="#7B69E0" />
                    <stop offset="1" stopColor="#553ED2" />
                  </linearGradient>
                </defs>
                <path className="draw" pathLength={1} d="M41 240a303 303 0 0 0 606 0" fill="none" stroke="url(#smile-ring)" strokeWidth="82" />
              </svg>
              {/* round, except the corner where the laptop keyboard is: the joke needs it */}
              <div className="photo">
                <Image
                  src={kidPhoto}
                  alt="Sophiko as a child with a hand on a laptop keyboard, mouth open in surprise"
                  fill
                  priority
                  quality={55}
                  placeholder="blur"
                  sizes="(max-width: 560px) 65vw, 450px"
                />
              </div>
              <div className="bubble">wait… why is the div not centered?!</div>
              <p className="cap">me, about 8, finding my first bug</p>
            </div>

            <div className="hl">
              <p>Hi, I&apos;m Sophiko Pkhikidze, from Tbilisi</p>
              <h1><span className="nb">Front-end</span> that makes people smile</h1>
            </div>

            <div className="intro">
              <p>
                Senior Software Engineer <span className="nb">(Front-End),</span> 7+ years in React, Next.js and
                TypeScript. I still get excited when a button feels nice to press.
              </p>
              <a className="btn blue" href="#work">See my work</a>
              <a className="btn line rec-only" href={CV} download>Download CV</a>
              <a className="btn line eng-only" href={GITHUB} target="_blank" rel="noopener">Read my code on GitHub</a>
            </div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <div className="top">
              <h2>Selected work</h2>
              <a href={GITHUB} target="_blank" rel="noopener">All my repos on GitHub</a>
            </div>

            <GeoLinkCard className="adj">
              <svg className="arch" viewBox="0 0 880 440" aria-hidden="true">
                <path pathLength={1} strokeDasharray={1} d="M52 440a388 388 0 0 1 776 0" fill="none" stroke="#9E92E7" strokeOpacity=".5" strokeWidth="104" />
              </svg>
              <div className="copy">
                <h3>Adjarabet.com and Adjarabet.am</h3>
                <p>
                  The #1 online gaming platform in Georgia and Armenia. I helped rewrite it from Angular to React and
                  Next.js, and built deposits, withdrawals, registration and account management.
                </p>
                <p className="when">Flutter Entertainment, 2021 to 2026</p>
              </div>
              <ul className="chips">
                <li>React</li><li>Next.js</li><li>TypeScript</li><li>Angular</li><li>React Query</li><li>i18n</li>
              </ul>
              <AdjarabetMocks />
            </GeoLinkCard>

            <div className="two">
              <a className="pc lav" href="https://skillgap-alpha.vercel.app" target="_blank" rel="noopener">
                <div className="t">
                  <h3>SkillGap</h3>
                  <p>Paste a job posting, see which skills you&apos;re missing, and get a week-by-week learning plan to close the gap.</p>
                  <small>React, TypeScript, Tailwind, Supabase</small>
                </div>
                <span className="demo">Try the live demo, no sign-up</span>
                <div className="im">
                  <Image src={skillgapShot} alt="SkillGap dashboard with a radar chart of skills and an 81% match score" sizes="720px" />
                </div>
              </a>
              <a className="pc sw" href="https://thejobtrackerapp.vercel.app" target="_blank" rel="noopener">
                <div className="t">
                  <h3>Job Tracker</h3>
                  <p>Every application in one place: a pipeline dashboard, a drag-and-drop board and interview reminders.</p>
                  <small>React, Vite, Supabase, Tailwind, Recharts, dnd-kit</small>
                </div>
                <span className="demo">Try the live demo, no sign-up</span>
                <div className="im">
                  <Image src={jobTrackerShot} alt="Job Tracker dashboard: 12 applications sent, 3 interviewing, 1 offer, and the next interview on a calendar page" sizes="720px" />
                </div>
              </a>
            </div>

            <div className="next">
              Your project here? I&apos;m free for the next one.
              <a className="btn white" href="#contact">Get in touch</a>
            </div>
          </div>
        </section>

        <section className="rw" id="rewrite">
          <div className="wrap">
            <MigrationSlider />
          </div>
        </section>

        <section className="light about" id="about">
          <div className="wrap ab">
            <div>
              <h2>Senior software engineer <span className="nb">(front-end),</span> part entertainer</h2>
              <p>
                I spent five years at Adjarabet building the parts of a betting platform where a bug costs real money:
                deposits, withdrawals, registration. On the side I made campaign sites for Radio Free Europe. Now I
                build my own tools, mostly for people looking for their next job.
              </p>
            </div>
            <div className="rec rec-only">
              <h3>Receipt for one developer</h3>
              <ul>
                <li>Years shipping UI<b>7+</b></li>
                <li>Framework rewrites<b>1</b></li>
                <li>React, Next.js, TypeScript<b>yes, yes, yes</b></li>
                <li>Markets<b>Georgia, Armenia</b></li>
                <li>Remote track record<b>5+ years</b></li>
                <li>Bad jokes<b>included</b></li>
              </ul>
              <div className="tot"><span>Available</span><span>now</span></div>
              <div className="stamp">Remote or relocate, EU ok</div>
            </div>
            <div className="skills eng-only">
              <h3>What I&apos;m good at</h3>
              <ul>
                <li><b>Framework migrations</b>Phased Angular to React and Next.js, one piece at a time</li>
                <li><b>Component libraries</b>Design systems that make the next feature cheaper</li>
                <li><b>Money flows</b>Payments, KYC registration, transaction history</li>
                <li><b>Localization</b>i18n and compliance for regulated markets</li>
                <li><b>Performance</b>Code splitting, render profiling, Core Web Vitals</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="light path" id="path">
          <div className="wrap">
            <h2>How I got here</h2>
            <div className="pg">
              <ul className="tiles">
                <li className="t-blue"><b>7+</b><span>years of <span className="nb">front-end</span></span></li>
                <li className="t-lav"><b>5</b>teams and clients</li>
                <li className="t-ink"><b>2</b>countries&apos; regulations</li>
                <li className="t-white"><b>2.5</b>years of React and Next.js in production</li>
              </ul>
              <ol className="tl">
                <li>
                  <time>2021</time>
                  <div>
                    <h3>Adjarabet, Flutter Entertainment</h3>
                    Full-time, Tbilisi, until Apr 2026
                    <ul className="eng-only">
                      <li>Angular to React and Next.js rewrite of the production platform</li>
                      <li>Deposits, withdrawals, registration, account management</li>
                      <li>Reusable component library</li>
                    </ul>
                  </div>
                </li>
                <li><time>2020</time><div><h3>GIPA</h3>Freelance, landing pages for national events</div></li>
                <li><time>2019</time><div><h3>Radio Free Europe / Radio Liberty</h3>Remote freelance, until May 2025</div></li>
                <li><time>2018</time><div><h3>Multi Task</h3>Full-time, three large iGaming products</div></li>
                <li><time>2017</time><div><h3>Geolab</h3>First commercial HTML, CSS and JS</div></li>
                <li><time>2015</time><div><h3>Tbilisi State University</h3>BSc in Computer Science, 2015 to 2019</div></li>
              </ol>
            </div>
          </div>
        </section>

        <section className="ct" id="contact">
          <div className="blob blob-1" /><div className="blob blob-2" /><div className="blob blob-3" /><div className="blob blob-4" />
          <div className="wrap">
            <h2 className="huge">Let&apos;s build something fun</h2>
            <p className="l">Open to remote work with EU teams, hybrid or on-site roles, and relocation within the EU.</p>
            <div className="acts">
              <a className="btn blue" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="btn line rec-only" href={CV} download>Download CV</a>
              <a className="btn line rec-only" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn line eng-only" href={GITHUB} target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
          <svg className="smile" viewBox="0 0 420 340" aria-hidden="true">
            <defs>
              <linearGradient id="smile-end" x1="0" x2="0" y1="0" y2="1">
                <stop stopColor="#fff" />
                <stop offset="1" stopColor="#9E92E7" />
              </linearGradient>
            </defs>
            <circle className="eye" cx="140" cy="60" r="32" fill="#fff" />
            <circle className="eye" cx="280" cy="60" r="32" fill="#fff" />
            <path d="M32 130a178 178 0 0 0 356 0" fill="none" stroke="url(#smile-end)" strokeWidth="64" />
          </svg>
          <div className="wrap">
            <footer>
              <span>Made in Tbilisi with too much blue and exactly enough coffee.</span>
              <div>
                <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
                <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </footer>
          </div>
        </section>
      </main>
      <PerfBadge />
    </>
  );
}
