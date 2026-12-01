const services = [
 ["Web Development",128,"Fast, scalable products built with modern stacks."],
 ["Mobile App Development",74,"iOS and Android apps shipped with care."],
 ["AI & Machine Learning",51,"Models, assistants and data pipelines."],
 ["UI/UX Design",96,"Research-led interfaces and design systems."],
 ["Graphic Design",88,"Visual work that holds up in every format."],
 ["Branding",63,"Identity systems with a clear point of view."],
 ["Digital Marketing",70,"Campaigns tied to measurable growth."],
 ["Video Production",37,"Story-driven video, edited end to end."],
 ["Content Writing",82,"Clear writing for products and people."],
 ["Automation",44,"Workflows that remove repetitive work."]
] as const;
export default function Services() {
 return <section id="categories"><div className="w">
  <div className="head"><div><span className="eyebrow">Services</span><h2 className="rv" style={{marginTop:14}}>Everything you need to build something great.</h2></div><p>Ten disciplines, one place. Counts below are demo placeholders until real talent joins.</p></div>
  <div className="svc">{services.map((s,i)=><a className="rv" href="#talent" key={s[0]}><span className="n">{String(i+1).padStart(2,"0")}</span><h3>{s[0]}</h3><p>{s[2]}</p><small>{s[1]} talent (demo) →</small></a>)}</div>
 </div></section>;
}
