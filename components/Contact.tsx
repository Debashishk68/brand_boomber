"use client";
import { FormEvent, useState } from "react";
export default function Contact() {
 const [status,setStatus]=useState("");
 const [ok,setOk]=useState(false);
 function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form=e.currentTarget;
  const d=new FormData(form);
  const email=String(d.get("email")||"").trim();
  const validEmail=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  if(!String(d.get("name")||"").trim()||!validEmail||!d.get("topic")||String(d.get("msg")||"").trim().length<10) {
   setOk(false);setStatus("Please fill in your name, a valid email, a topic and a message of at least 10 characters.");return;
  }
  setOk(true);setStatus("Looks good. Sending is not connected in this preview, so please call +91 62059 37163 for now.");
 }
 return <section id="contact"><div className="w ct">
  <div><span className="eyebrow">Contact</span><h2 className="rv" style={{marginTop:14}}>Let’s talk.</h2>
   <p className="lead">Tell us about your project or your question. Our team will get back to you.</p>
   <ul className="ch">
    <li><span>Phone</span><a href="tel:+916205937163">+91 62059 37163</a></li>
    <li><span>Instagram</span><a href="https://www.instagram.com/brandboomer.in?stkn=MTV6NDF3dzhlYm96OA==" target="_blank" rel="noopener noreferrer">@brandboomer.in ↗</a></li>
    <li><span>X</span><a href="https://x.com/brand_boomer" target="_blank" rel="noopener noreferrer">@brand_boomer ↗</a></li>
    <li><span>LinkedIn</span><a href="https://www.linkedin.com/company/brandboomer/" target="_blank" rel="noopener noreferrer">BrandBoomer ↗</a></li>
    <li><span>YouTube</span><a href="https://youtube.com/@brandboomerin?si=U6zCrNcx43IizA8b" target="_blank" rel="noopener noreferrer">@brandboomerin ↗</a></li>
   </ul>
  </div>
  <form className="fm rv" onSubmit={submit} noValidate>
   <div className="two"><label>Your name *<input name="name" autoComplete="name" required/></label><label>Email address *<input name="email" type="email" autoComplete="email" required/></label></div>
   <div className="two"><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel"/></label>
    <label>I’m interested in *<select name="topic" required><option value="">Choose one</option><option>Hiring a freelancer</option><option>Working as a freelancer</option><option>Posting a project</option><option>Partnership</option><option>Support</option><option>Other</option></select></label>
   </div>
   <label>Message *<textarea name="msg" required minLength={10}/></label>
   <button className="btn p" type="submit" style={{justifySelf:"start"}}>Send enquiry →</button>
   <div id="fs" className={status?(ok?"ok":"err"):""} role="status" aria-live="polite">{status}</div>
   <small>Your information will only be used to respond to your enquiry.</small>
  </form>
 </div></section>;
}
