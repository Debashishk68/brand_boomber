const talent = [
 ["AM","Aanya Mehta","Product Designer","Kolkata, IN","₹2,400","4.9",["Figma","Design systems","Prototyping"]],
 ["RK","Rohan Kapoor","Full-stack Developer","Bengaluru, IN","₹3,100","4.8",["Next.js","TypeScript","PostgreSQL"]],
 ["SN","Sara Noor","Brand Strategist","Mumbai, IN","₹2,800","5.0",["Identity","Naming","Art direction"]],
 ["DB","Dev Bose","ML Engineer","Remote","₹3,600","4.9",["Python","LLMs","Automation"]]
] as const;
export default function Talent() {
 return <section id="talent" style={{background:"var(--bg2)",borderBlock:"1px solid var(--bd)"}}><div className="w">
  <div className="head"><div><span className="eyebrow">Featured talent</span><h2 className="rv" style={{marginTop:14}}>Meet the talent behind great work.</h2></div><p>Demo profiles with fictional people, shown to illustrate the layout.</p></div>
  <div className="tal">{talent.map(t=><a className="t rv" href="#talent" key={t[0]}>
    <div className="mono">{t[0]}</div><h3>{t[1]}</h3>
    <div className="row"><span>{t[2]}</span><span>★ {t[5]}</span></div>
    <div className="row"><span>{t[3]}</span><span style={{color:"var(--fg)",fontWeight:700}}>{t[4]}/hr</span></div>
    <div className="sk">{t[6].map(skill=><span key={skill}>{skill}</span>)}</div><span className="demo">Demo profile</span>
  </a>)}</div>
 </div></section>;
}
