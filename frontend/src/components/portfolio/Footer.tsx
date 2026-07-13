export function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-gradient-primary grid place-items-center font-display font-bold text-primary-foreground">C</span>
            <span className="font-display font-semibold text-lg">Click<span className="text-gradient">Craze</span> Creations</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Crafting cinematic mobile products for ambitious founders.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-foreground">About</a>
          <a href="#services" className="hover:text-foreground">Services</a>
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#process" className="hover:text-foreground">Process</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </div>
        <div className="md:text-right text-xs text-muted-foreground font-mono">
          © {new Date().getFullYear()} ClickCraze Creations
          <br />
          <span className="text-neon-cyan">Crafted with obsession.</span>
        </div>
      </div>
    </footer>
  );
}
