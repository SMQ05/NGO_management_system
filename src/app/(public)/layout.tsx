import Link from "next/link";

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
                <div className="container flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">Al Qaim</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
                        <Link href="/about" className="transition-colors hover:text-primary">About</Link>
                        <Link href="/projects" className="transition-colors hover:text-primary">Projects</Link>
                        <Link href="/gallery" className="transition-colors hover:text-primary">Gallery</Link>
                        <Link href="/contact" className="transition-colors hover:text-primary">Contact</Link>
                    </nav>

                    <Link href="/donate" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                        Donate Now
                    </Link>
                </div>
            </header>

            <main className="flex-1">
                {children}
            </main>

            <footer className="border-t bg-muted/50 py-12">
                <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-lg mb-4">Al Qaim Foundation</h3>
                        <p className="text-sm text-gray-500">Serving humanity with dignity and transparency.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link href="/projects">Our Projects</Link></li>
                            <li><Link href="/donate">Donate</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li>+92 300 1234567</li>
                            <li>info@alqaim.org</li>
                            <li>Lahore, Pakistan</li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}
