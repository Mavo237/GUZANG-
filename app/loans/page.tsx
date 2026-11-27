"use client";
import Navbar from "../../components/Navbar";
import { useState } from "react";
import { loans } from "../../lib/mockData";
export default function Loans() {
  const [amt,setAmt]=useState(""); const [done,setDone]=useState(false);
  return <div><Navbar/><div className="container"><h2>🏦 Loans</h2><p style={{color:"#6b7280"}}>Low interest • Fast approval</p>
  <div className="card"><label>Loan Amount (FCFA)</label><input value={amt} onChange={e=>setAmt(e.target.value)} placeholder="e.g. 50000" type="number"/><label style={{marginTop:10,display:"block"}}>Purpose</label><select><option>Business</option><option>School Fees</option><option>Health</option><option>Agriculture</option></select>{done?<p style={{background:"#fef9c3",padding:12,borderRadius:12,marginTop:12,fontWeight:700}}>⏳ Request for {amt} FCFA submitted! Waiting for Admin approval.</p>:<button className="btn-yellow" style={{marginTop:12}} onClick={()=>{if(amt) setDone(true)}}>Submit Loan Request</button>}</div>
  <h3 style={{marginTop:16}}>My Loans</h3>{loans.map(l=><div key={l.id} className="card" style={{display:"flex",justifyContent:"space-between"}}><div><b>{l.amount.toLocaleString()} FCFA</b><p style={{color:"#6b7280",fontSize:13}}>{l.purpose} • {l.date}</p></div><span className={`badge ${l.status==="Approved"?"badge-green":"badge-yellow"}`}>{l.status}</span></div>)}
  </div></div>;
}
