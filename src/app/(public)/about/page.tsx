import { Card, CardContent } from '@/components/ui/Card';

export default function AboutPage() {
    return (
        <div className="py-16 bg-white">
            <div className="container">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h1 className="text-4xl font-bold mb-6 text-primary">About Al Qaim Foundation</h1>
                    <p className="text-lg text-gray-600">
                        Founded with the vision to serve humanity without discrimination. We believe in dignity, transparency, and sustainable development.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed">
                            To empower marginalized communities through education, healthcare, and economic support. We strive to create a society where every individual has access to basic human needs and the opportunity to thrive.
                        </p>
                        <h2 className="text-3xl font-bold">Our Vision</h2>
                        <p className="text-gray-600 leading-relaxed">
                            A world where poverty and suffering are alleviated through collective responsibility and compassion.
                        </p>
                    </div>
                    <div className="bg-gray-100 rounded-2xl h-80 flex items-center justify-center text-gray-400">
                        {/* Placeholder for team/mission image */}
                        <span className="text-6xl">🤝</span>
                    </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-12 text-center">
                    <h2 className="text-3xl font-bold mb-8">Our Core Values</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        <Card className="border-none shadow-none bg-transparent">
                            <CardContent>
                                <div className="text-4xl mb-4">⚖️</div>
                                <h3 className="font-bold text-xl mb-2">Integrity</h3>
                                <p className="text-gray-500 text-sm">We uphold the highest standards of honesty and transparency in all our operations.</p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-none bg-transparent">
                            <CardContent>
                                <div className="text-4xl mb-4">🤲</div>
                                <h3 className="font-bold text-xl mb-2">Compassion</h3>
                                <p className="text-gray-500 text-sm">We serve with empathy and kindness, respecting the dignity of every beneficiary.</p>
                            </CardContent>
                        </Card>
                        <Card className="border-none shadow-none bg-transparent">
                            <CardContent>
                                <div className="text-4xl mb-4">🚀</div>
                                <h3 className="font-bold text-xl mb-2">Excellence</h3>
                                <p className="text-gray-500 text-sm">We strive for efficiency and impact in every project we undertake.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
