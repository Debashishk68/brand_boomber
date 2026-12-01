const testimonials=[
 ["The brief structure alone saved us two rounds of revisions.","Demo Client","Founder, sample studio"],
 ["Milestones and chat in one place made handovers painless.","Demo Freelancer","Product designer"],
 ["I found a developer who actually read the requirements.","Demo Client","Operations lead"]
] as const;
export default function Testimonials() {
 return <section style={{paddingTop:0}}><div className="w">
  <div className="head"><div><span className="eyebrow">Testimonials</span><h2 className="rv" style={{marginTop:14}}>Real connections. Meaningful work.</h2></div><p>Sample testimonials, demo content only.</p></div>
  <div className="ts">{testimonials.map((t,i)=><blockquote className="rv" key={i}><span className="star">★★★★★</span>“{t[0]}”<cite><b>{t[1]}</b>{t[2]}</cite></blockquote>)}</div>
 </div></section>;
}
