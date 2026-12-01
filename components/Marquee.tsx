export default function Marquee() {
  const words=["CREATE","DESIGN","DEVELOP","INNOVATE","BUILD","COLLABORATE"];
  return <div className="mq" aria-hidden="true"><div>{[...words,...words].map((word,i)=><span key={i}>{word}{i!==words.length*2-1 ? <b>•</b> : null}</span>)}</div></div>;
}
