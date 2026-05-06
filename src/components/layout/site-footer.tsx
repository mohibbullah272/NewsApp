
function Footer() {
    const links = ["About","Privacy","Terms","Contact","Careers"];
   
    return (
      <footer className="bg-gray-950 border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-2xl font-black" style={{ fontFamily:"'Newsreader',Georgia,serif", color:"white" }}>
              News<span style={{ color:"#E8A020" }}>CTL</span>
            </span>
            <p className="text-[11px] text-gray-600 mt-1">Fast. Verified. Yours.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {links.map(l => (
              <button key={l} className="text-sm text-gray-500 hover:text-white transition-colors">{l}</button>
            ))}
          </div>
          <p className="text-xs text-gray-700">© 2025 NewsCTL. All rights reserved.</p>
        </div>
      </footer>
    );
  }