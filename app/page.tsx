import Link from "next/link";
export default function Home() {
  return (
    <div className="container">
      <div style={{textAlign:"center",marginTop:20}}><div style={{fontSize:50}}>🌱</div><h1 style={{fontSize:32,color:"#14532D"}}>GUZANG</h1><p style={{color:"#6b7280"}}>Save. Borrow. Grow Together.</p></div>
      <div className="hero" style={{marginTop:20}}><p>Join 2,400+ members in Buea</p><h2 style={{fontSize:28,marginTop:8}}>Your Money,<br/>Your Community.</h2><p style={{marginTop:8,color:"#bbf7d0"}}>Save weekly, get low-interest loans, earn dividends.</p></div>
      <div className="grid2" style={{marginTop:14}}><div className="card" style={{textAlign:"center"}}><b>12% p.a</b><p>On Savings</p></div><div className="card" style={{textAlign:"center"}}><b>5% Flat</b><p>On Loans</p></div></div>
      <Link href="/dashboard"><button className="btn-green" style={{marginTop:16}}>Login to Dashboard →</button></Link>
      <button className="btn-yellow" style={{marginTop:10}}>Create Free Account</button>
      <p style={{textAlign:"center",marginTop:12,color:"#6b7280",fontSize:13}}>Licensed Cooperative • Buea, Cameroon</p>
    </div>
  );
}
