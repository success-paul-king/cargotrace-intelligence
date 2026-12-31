import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Synthetic examples: departure delay (hours), port wait (hours), late arrival.
const examples = [
  [0,0,0],[0,2,0],[1,1,0],[2,0,0],[1,4,0],[2,3,0],[4,1,0],
  [3,4,1],[5,2,0],[1,7,1],[4,5,1],[6,3,1],[2,9,1],[5,7,1],
  [7,6,1],[8,2,1],[8,10,1],[6,12,1],[0,9,0],[3,11,1]
];

export default function RiskDemo() {
  const [delay, setDelay] = useState(4);
  const [wait, setWait] = useState(6);
  const distance = ([d,w]) => (d-delay)**2 + (w-wait)**2;
  const nearest = [...examples].sort((a,b)=>distance(a)-distance(b)).slice(0,5);
  const late = nearest.filter(row=>row[2]).length;
  return <section className="wrap risk-demo" id="ai-demo">
    <div>
      <p className="eyebrow">Interactive AI demo</p>
      <h2>Which shipment needs attention?</h2>
      <p>Adjust the delays to see how a freight team could prioritize a shipment for review. A machine learning model compares your inputs with 20 example shipments and checks whether most of the five closest matches arrived late.</p>
      <details><summary>How the model works</summary>
        <p>This k-nearest neighbors classifier measures distance using departure delay and port wait in hours. Three or more late matches trigger a review. The model runs in your browser and has not been validated for operational use.</p>
      </details>
      <Link className="textlink" to="/dashboard">Explore the dashboard <ArrowRight/></Link>
    </div>
    <div className="risk-controls">
      {[[delay,setDelay,8,"Departure delay"],[wait,setWait,12,"Port wait"]].map(([value,set,max,label])=>
        <label key={label}>{label} <b>{value} h</b>
          <input type="range" min="0" max={max} value={value} aria-label={label} aria-valuetext={value+" hours"} onChange={e=>set(+e.target.value)}/>
        </label>)}
      <div aria-live="polite" aria-atomic="true">
        <div className="votes" aria-hidden="true">{nearest.map((row,i)=><i key={i} className={row[2]?"late":""}/>)}</div>
        <strong>{late >= 3 ? "Review delivery window" : "Continue monitoring"}</strong>
        <p>{late} of 5 similar shipments arrived late.</p>
      </div>
    </div>
  </section>;
}

