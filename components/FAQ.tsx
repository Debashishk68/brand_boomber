"use client";
import { useState } from "react";
const faqs=[
 ["How does the platform work?","Clients post a brief or browse talent, freelancers send proposals, and both sides agree on milestones before work starts."],
 ["How can I hire a freelancer?","Search by skill, review profiles and portfolios, shortlist candidates, then message and hire."],
 ["How do I become a freelancer?","Create an account, choose the freelancer path, and complete your profile with skills, portfolio and rate."],
 ["How do payments work?","Payment flow will use Razorpay with milestone-based releases. This is planned for a later phase."],
 ["Can I post projects for free?","Pricing is not finalised yet. This answer will be updated before launch."],
 ["How are freelancers selected?","Clients choose from proposals. Review criteria for profiles will be published before launch."],
 ["How can I contact support?","Use the contact form on this page, or call +91 62059 37163."]
] as const;
export default function FAQ() {
 const [opened,setOpened]=useState<number|null>(null);
 return <section style={{paddingTop:0}}><div className="w faq">
  <div><span className="eyebrow">FAQ</span><h2 style={{marginTop:14}}>Questions, answered.</h2></div>
  <div>{faqs.map(([q,a],i)=><details key={q} open={opened===i} onToggle={e=>{if((e.currentTarget as HTMLDetailsElement).open)setOpened(i);}}><summary onClick={e=>{e.preventDefault();setOpened(opened===i?null:i);}}>{q}</summary><p>{a}</p></details>)}</div>
 </div></section>;
}
