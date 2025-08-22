export default function Footer() {
  return (
    <footer style={{marginTop:32, padding:'24px 0', background:'#f9fafb', color:'#111'}}>
      <div className="container">© {new Date().getFullYear()} Related Target Store</div>
    </footer>
  );
}
