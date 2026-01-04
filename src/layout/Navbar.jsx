import { Button } from "@/components/Button";
const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#testimonials', label: 'Testimonials' },
]

export const Navbar = () => {
    return <header className="fixed top-0 left-0 right-0 bg-transparent py-5">
        <nav className="container mx-auto flex items-center justify-between">
            <a className="text-xl tracking-tight hover:text-primary cursor-pointer">Mark<span className="text-primary">.</span></a>
            {/* Dekstop Nav */}
<div className="flex items-center gap-1">
    <div className="glass rounded-full px-1 flex py-1 items-center gap-1">
        {navLinks.map((link) => (
            <a className="px-2 py-1 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface" key={link.href} href={link.href}>
                {link.label}
            </a>
        ))}
    </div>
</div>

<div>
    <button>Contact Me</button>
</div>
        </nav>
    </header>
}
