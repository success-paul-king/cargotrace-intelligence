import RiskDemo from "../RiskDemo.jsx";
import { useEffect, useState } from "react";
import { Monitor, AudienceStrip, Trace } from "../Motion.jsx";
import { Link } from "react-router-dom";
import {
  ArrowRight,

  ShieldCheck,

  Route,
  TrendingUp,
  AlertTriangle,
  Clock3,
  CheckCircle2,
} from "lucide-react";
export default function Home() {
  return (
    <main>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">B2B logistics intelligence</p>
          <Headline/>
          <p className="lead">Logisentra helps freight forwarders and logistics teams review shipment delays. Try our AI demo to see how similar shipments can help your team decide what to review first.</p>
          <div className="actions">
            <Link className="btn" to="/contact">Get a quote <ArrowRight/></Link>
            <Link className="btn ghost" to="/product">See the platform</Link>
          </div>
          <div className="capabilities">
            <div>Track<small>Shipment status</small></div>
            <div>Predict<small>Arrival times</small></div>
            <div>Resolve<small>Route exceptions</small></div>
          </div>
        </div>
        <Monitor/>
      </section>
      <AudienceStrip/>
      <RiskDemo/>
      <section className="wrap section">
        <div className="sectionhead">
          <div>
            <p className="eyebrow">ONE CLEARER PICTURE</p>
            <h2>
              From uncertainty to <span>forward motion.</span>
            </h2>
          </div>
          <p>
            Know what needs attention, why it matters, and where to act first.
          </p>
        </div>
        <div className="cards">
          <article>
            <Trace type={0}/>
            <div className="icon cyan">
              <ShieldCheck />
            </div>
            <small>01 / RISK INTELLIGENCE</small>
            <h3>See disruption before it spreads.</h3>
            <p>
              Bring shipment status, route conditions, and exception signals
              into one risk-focused view.
            </p>
            <Link to="/product">
              Explore risk engine <ArrowRight />
            </Link>
          </article>
          <article>
            <Trace type={1}/>
            <div className="icon blue">
              <Route />
            </div>
            <small>02 / ROUTE PERFORMANCE</small>
            <h3>Understand every mile.</h3>
            <p>
              Compare route performance, identify recurring delays, and make
              informed planning decisions.
            </p>
            <Link to="/product">
              Explore route analytics <ArrowRight />
            </Link>
          </article>
          <article>
            <Trace type={2}/>
            <div className="icon violet">
              <TrendingUp />
            </div>
            <small>03 / OPERATIONAL CLARITY</small>
            <h3>Turn signals into action.</h3>
            <p>
              Prioritize exceptions with clear context, ownership, and next-step
              recommendations.
            </p>
            <Link to="/product">
              Explore the platform <ArrowRight />
            </Link>
          </article>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <p className="eyebrow">BUILT AROUND YOUR WORKFLOW</p>
            <h2>
              One view. Better decisions.
              <br />
              <span>Fewer surprises.</span>
            </h2>
            <p className="muted">
              Bring shipment details, risk indicators, and operational context
              together so your team can spend less time piecing together updates
              and more time acting on them.
            </p>
            <Link className="btn ghost" to="/technology">
              See how it works <ArrowRight />
            </Link>
          </div>
          <div className="signals">
            <div className="signalhead">
              EXCEPTION PRIORITY <small>ILLUSTRATIVE DATA</small>
            </div>
            <div className="signal">
              <AlertTriangle />
              <div>
                <b>Port congestion alert</b>
                <small>Rotterdam · Route condition</small>
              </div>
              <em className="high">Elevated</em>
            </div>
            <div className="signal">
              <Clock3 />
              <div>
                <b>ETA variance detected</b>
                <small>Lagos → Antwerp · Schedule</small>
              </div>
              <em className="mid">Review</em>
            </div>
            <div className="signal">
              <CheckCircle2 />
              <div>
                <b>Documentation verified</b>
                <small>Shanghai → Rotterdam · Cargo</small>
              </div>
              <em className="low">Clear</em>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="cta">
          <div>
            <p className="eyebrow">YOUR NEXT MOVE STARTS HERE</p>
            <h2>
              Bring your supply chain
              <br />
              into focus.
            </h2>
            <p>
              See how Logisentra can help your team work with greater clarity.
            </p>
          </div>
          <Link className="btn" to="/contact">
            Talk to our team <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}

const endings = ["one clear view.", "tracked in transit.", "from port to door."];

function Headline() {
  const [text, setText] = useState(endings[0]);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    function start() {
      clearTimeout(timer);
      setText(endings[0]);
      if (media.matches) return;
      let index = 0;
      let count = endings[0].length;
      let deleting = true;
      function tick() {
        count += deleting ? -1 : 1;
        setText(endings[index].slice(0, count));
        if (!count) {
          index = (index + 1) % endings.length;
          deleting = false;
        } else if (count === endings[index].length) {
          deleting = true;
          timer = setTimeout(tick, 3800);
          return;
        }
        timer = setTimeout(tick, deleting ? 28 : 58);
      }
      timer = setTimeout(tick, 3800);
    }
    start();
    media.addEventListener("change", start);
    return () => {
      clearTimeout(timer);
      media.removeEventListener("change", start);
    };
  }, []);
  return <h1 aria-label="Every shipment, one clear view.">
    Every <span>shipment,</span><br/>
    <span className="typed-ending" aria-hidden="true">{text}</span>
  </h1>;
}
