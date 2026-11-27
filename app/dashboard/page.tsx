import Navbar from "../../components/Navbar";
import { user, transactions } from "../../lib/mockData";
import Link from "next/link";
export default function Dashboard() {
  const pct = Math.round((user.balance / user.target) * 100);
  return <div><Navbar/><div className="container"><h2>Welcome back, {user.name} 👋</h2><p style={{color:"#6b7280"}}>Member since Jan 2026</p>
  <div className="hero"><p>Total Savings Balance</p><h1 style={{fontSize:36}}>{user.balance.toLocaleString()} FCFA</h1><p style={{color:"#bbf7d0",marginTop:6}}>Target: {user.target.toLocaleString()} FCFA • {pct}%</p><div className="progress" style={{marginTop:10,background:"rgba(255,255,255,0.2)"}}><div className="progress-fill" style={{width:`${pct}%`,background:"#FACC15"}} /></div></div>
  <div className="grid2"><div className="card"><p>Active Loan</p><b>{user.loanActive.toLocaleString()} FCFA</b><br/><span className="badge badge-yellow">Repaying</span></div><div className="card"><p>Shares</p><b>{user.shares} Shares</b><br/><span className="badge badge-green">Dividend Ready</span></div></div>
  <div className="grid2" style={{marginTop:12}}><Link href="/savings"><button className="btn-green">+ Save Now</button></Link><Link href="/loans"><button className="btn-outline">Request Loan</button></Link></div>
  <h3 style={{marginTop:18}}>Recent Activity</h3>{transactions.map(t=> <div key={t.id} className="card" style={{display:"flex",justifyContent:"space-between"}}><div><b>{t.type}</b><p style={{color:"#6b7280",fontSize:13}}>{t.date}</p></div><b style={{color:t.amount>0?"#15803d":"#dc2626"}}>{t.amount>0?"+":""}{t.amount.toLocaleString()}</b></div>)}
  </div></div>;
}
