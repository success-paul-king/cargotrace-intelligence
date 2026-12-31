import { useEffect, useState } from "react";
import { Pause, Play, Ship } from "lucide-react";
import "./motion.css";

const audiences = ["Freight forwarders", "Logistics teams", "Supply chain leaders", "Operations analysts", "Importers", "Exporters"];

export function AudienceStrip() {
  const [paused, pause] = useState(false);
  return <section className="proof audience" aria-label="Who we serve">
    <div className="wrap strip-title">Built for complex supply chains
      <span/>
      <button className="motion-toggle" aria-label={paused ? "Play scrolling text" : "Pause scrolling text"} onClick={() => pause(!paused)}>
        {paused ? <Play size={14}/> : <Pause size={14}/>}
      </button>
    </div>
    <div className="ribbon" style={{animationPlayState: paused ? "paused" : undefined}}>
      {[0,1].map(copy => <div key={copy} aria-hidden={copy === 1}>
        {audiences.map(name => <strong key={name}>{name}</strong>)}
      </div>)}
    </div>
  </section>;
}

const milestones = [
  ["08:12","Container loaded","OK","Awaiting departure"],
  ["08:36","Vessel departed","OK","Tracking vessel"],
  ["09:04","Port congestion","ALERT","Checking arrival forecast"],
  ["09:05","ETA revised","+6H","Review delivery window"]
];

export function Monitor() {
  const [stage, select] = useState(0);
  const [playing, play] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    function stop() { if (query.matches) { play(false); select(3); } }
    stop();
    query.addEventListener("change", stop);
    return () => query.removeEventListener("change", stop);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => select((stage+1)%4), stage === 3 ? 4600 : 2600);
    return () => clearTimeout(timer);
  }, [playing,stage]);
  return <aside className="console" aria-label="Example shipment analysis">
    <div className="bar"><i/><i/><i/>logisentra / shipment monitor
      <button className="motion-toggle" aria-label={playing ? "Pause shipment demo" : "Play shipment demo"} onClick={() => play(!playing)}>
        {playing ? <Pause size={14}/> : <Play size={14}/>}
      </button>
    </div>
    <div className="readout">
      <div className="manifest"><Ship/> LS-2841 <small>DEMO DATA</small></div>
      <div className="lane">Shanghai <span style={{"--progress": ["0%","26%","54%","68%"][stage]}}>
        <i key={stage} className={stage > 1 ? "warning" : ""}/>
      </span> Rotterdam</div>
      <div className="events">
        {milestones.map(([time,label,status],index) =>
          <button key={label} aria-pressed={stage===index} onClick={() => {play(false); select(index);}}>
            <time>{time}</time>{label}<b>{status}</b>
          </button>)}
      </div>
      <div key={stage} className="command">› {milestones[stage][3]} <i/></div>
    </div>
  </aside>;
}

export function Trace({type}) {
  const routes = ["M0 43H34L42 34L52 50L66 9L79 56L90 33L101 43H156","M5 50C44 50 27 12 74 12S105 52 150 22"];
  return <svg className="trace" viewBox="0 0 156 64" aria-hidden="true">
    {[12,32,52].map(y => <path key={y} d={'M0 '+y+'h156'} stroke="#514162" strokeDasharray="2 4"/>)}
    {type===2 ? [14,30,23,34,28,46,40,54].map((h,i) =>
      <rect key={i} x={i*20} y={60-h} width="12" height={h} rx="2" fill="currentColor" opacity={.3+i*.1} style={{animationDelay:i*90+"ms"}}/>)
      : <>
        <path d={routes[type]} stroke="currentColor" opacity=".22" fill="none" strokeWidth="2"/>
        <path className="draw" pathLength="1" d={routes[type]} stroke="currentColor" fill="none" strokeWidth="2.5"/>
        <circle cx={type?74:66} cy={type?12:9} r="5" fill={type?"currentColor":"#ffbd9e"}/>
      </>}
  </svg>;
}
