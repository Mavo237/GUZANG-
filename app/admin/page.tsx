"use client";
import { useState } from "react";
import Link from "next/link";
export default function Admin() {
  const [list,setList]=useState([{id:1,name:"Khalifa James",amount:50000,purpose:"School Fees",status:"Pending"},{id:2,name:"Amina B.",amount:75000,purpose:"Business",status:"Pending"}]);
  return <div className="container"><div style={{display:"flex",justifyContent:"space-between"}}><h2>🛡️ Admin Panel</h2><Link href="/dashboard">← Back</Link></div>
  <div className="grid2"><div className="card" style={{textAlign:"center"}}><b>2,400</b><p>Total Members</p></div><div className="card" style={{textAlign:"center"}}><b>4.2M FCFA</b><p>Total Savings</p></div></div>
  <h3 style={{marginTop:16}}>Pending Loan Approvals</h3>{list.map(l=><div key={l.id} className="card"><div style={{display:"flex",justifyContent:"space-between"}}><b>{l.name}</b><span className={`badge ${l.status==="Approved"?"badge-green":l.status==="Rejected"?"badge-red":"badge-yellow"}`}>{l.status}</span></div><p style={{color:"#6b7280"}}>{l.amount.toLocaleString()} FCFA • {l.purpose}</p>{l.status==="Pending"&&<div style={{display:"flex",gap:8,marginTop:10}}><button className="btn-green" style={{padding:10}} onClick={()=>setList(list.map(x=>x.id===l.id?{...x,status:"Approved"}:x))}>Approve</button><button style={{background:"#ef4444",color:"white",padding:10,borderRadius:12,width:"100%",fontWeight:700}} onClick={()=>setList(list.map(x=>x.id===l.id?{...x,status:"Rejected"}:x))}>Reject</button></div>}</div>)}
  </div>;
}
