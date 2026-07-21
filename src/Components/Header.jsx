const navLinks = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "Services", href: "#services" },
  { id: 3, title: "Portfolio", href: "#portfolio" },
  { id: 4, title: "About", href: "#about" },
  { id: 5, title: "Pricing", href: "#pricing" },
  { id: 6, title: "Contact", href: "#contact" },
];

function Header() {
  return (
    <header className="bg-black/90 p-4 fixed top-0 left-0 w-full z-50 backdrop-blur-sm">
      <div className="container mx-auto flex justify-between items-center px-4">
        <a href="/" className="w-24 md:w-32 block">
          <img
            src="/src/assets/logo.png"
            alt="Kasper Logo"
            className="w-full h-auto"
          />
        </a>

        <nav className="hidden md:block">
          <ul className="flex justify-center items-center gap-4">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="text-white text-sm md:text-base font-medium"
              >
                <a
                  href={link.href}
                  className="border-b-2 border-transparent hover:text-sky-400 hover:border-sky-400 p-2 block duration-300 transition-colors"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
