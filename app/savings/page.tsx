"use client";
import Navbar from "../../components/Navbar";
import { useState } from "react";
export default function Savings() {
  const [amt,setAmt]=useState(""); const [done,setDone]=useState(false);
  return <div><Navbar/><div className="container"><h2>💰 Savings</h2><p style={{color:"#6b7280"}}>Save for your future</p>
  <div className="card"><p>Current Balance</p><h1 style={{color:"#14532D"}}>125,000 FCFA</h1><div className="progress" style={{marginTop:10}}><div className="progress-fill" style={{width:"25%"}}/></div><p style={{fontSize:13,marginTop:6}}>25% of 500,000 FCFA goal</p></div>
  <div className="card"><label>Amount to Save (FCFA)</label><input value={amt} onChange={e=>setAmt(e.target.value)} placeholder="e.g. 25000" type="number"/><label style={{marginTop:10,display:"block"}}>Payment Method</label><select><option>MTN MoMo</option><option>Orange Money</option><option>Bank Transfer</option></select>{done?<p style={{background:"#dcfce7",padding:12,borderRadius:12,marginTop:12,color:"#15803d",fontWeight:700}}>✅ {amt} FCFA saved successfully!</p>:<button className="btn-green" style={{marginTop:12}} onClick={()=>{if(amt) setDone(true)}}>Confirm Savings</button>}</div>
  <div className="grid2">{["5,000","10,000","25,000","50,000"].map(v=><button key={v} className="btn-outline" onClick={()=>setAmt(v.replace(",",""))}>{v} FCFA</button>)}</div>
  </div></div>;
}
