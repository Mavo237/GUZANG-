import Link from "next/link";
export default function Navbar() {
  return (
    <div>
      <div className="topbar"><b>🌱 GUZANG</b><Link href="/admin" style={{background:"#FACC15",color:"#14532D",padding:"6px 12px",borderRadius:999,fontSize:13,fontWeight:800}}>Admin</Link></div>
      <div className="bottomnav">
        <Link href="/dashboard">🏠 Home</Link>
        <Link href="/savings">💰 Save</Link>
        <Link href="/loans">🏦 Loans</Link>
        <Link href="/">🚪 Logout</Link>
      </div>
    </div>
  );
}
