import Hero from '@/components/public/Hero';
import { getDashboardStats } from '@/app/actions';
import { Users, Heart, Droplets, BookOpen } from 'lucide-react';

export default async function HomePage() {
    const stats = await getDashboardStats();

    // Mock icons for categories
    const features = [
        { icon: <BookOpen className="h-8 w-8 text-primary" />, title: 'Education', desc: 'Providing quality education to underprivileged children.' },
        { icon: <Heart className="h-8 w-8 text-red-500" />, title: 'Health', desc: 'Free medical camps and surgeries for the needy.' },
        { icon: <Droplets className="h-8 w-8 text-blue-500" />, title: 'Water', desc: 'Clean drinking water through wells and filtration plants.' },
        { icon: <Users className="h-8 w-8 text-yellow-600" />, title: 'Social Welfare', desc: 'Ration distribution and financial aid for widows.' },
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Hero />

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="p-6 rounded-xl bg-green-50">
                            <div className="text-4xl font-bold text-primary mb-2">{stats.activeProjects + stats.completedProjects}</div>
                            <div className="text-gray-600 font-medium">Total Projects</div>
                        </div>
                        <div className="p-6 rounded-xl bg-green-50">
                            <div className="text-4xl font-bold text-primary mb-2">{stats.completedProjects}</div>
                            <div className="text-gray-600 font-medium">Completed</div>
                        </div>
                        <div className="p-6 rounded-xl bg-green-50">
                            <div className="text-4xl font-bold text-primary mb-2">100%</div>
                            <div className="text-gray-600 font-medium">Transparency</div>
                        </div>
                        <div className="p-6 rounded-xl bg-green-50">
                            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                            <div className="text-gray-600 font-medium">Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-gray-50">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Areas of Focus</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">We work across multiple sectors to ensure holistic development of the society.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((f, i) => (
                            <div key={i} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
                                <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                    {f.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
