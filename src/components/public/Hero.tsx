import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Hero() {
    return (
        <section className="relative bg-primary text-white py-20 lg:py-32 overflow-hidden">
            <div className="container relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    Empowering Humanity with <br /> Hope and Dignity
                </h1>
                <p className="text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                    Al Qaim Foundation is dedicated to providing education, healthcare, and basic needs to the underserved communities of Pakistan. Join us in making a difference.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/donate">
                        <Button size="lg" variant="secondary" className="w-full sm:w-auto font-bold shadow-lg text-lg px-8">
                            Donate Now
                        </Button>
                    </Link>
                    <Link href="/projects">
                        <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8">
                            View Our Projects
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-10%] md:right-[-5%] w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>
        </section>
    );
}
