export default function Header() {
  return (
    <header style={{position:'sticky', top:0, zIndex:50, background:'#111827', color:'#fff', padding:'12px 16px'}}>
      <div className="container" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <strong>RELATED TARGET STORE</strong>
        <nav style={{display:'flex', gap:12}}>
          <a href="/">Home</a>
          <a href="/product">Product</a>
          <a href="/preview">Preview</a>
        </nav>
      </div>
    </header>
  );
}
