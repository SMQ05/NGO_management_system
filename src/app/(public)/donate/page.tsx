import DonateForm from '@/components/public/DonateForm';

export default function DonatePage() {
    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="container px-4">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8">

                    <div className="flex-1 space-y-6">
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                            Make a Real Difference Today
                        </h1>
                        <p className="text-lg text-gray-600">
                            Your donation ensures that education, healthcare, and basic necessities reach those who need them most.
                            We operate with 100% transparency.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="p-4 bg-white rounded-lg shadow-sm border border-l-4 border-l-primary">
                                <div className="text-2xl font-bold text-primary">10+</div>
                                <div className="text-sm text-gray-500">Years of Service</div>
                            </div>
                            <div className="p-4 bg-white rounded-lg shadow-sm border border-l-4 border-l-secondary">
                                <div className="text-2xl font-bold text-secondary">50k+</div>
                                <div className="text-sm text-gray-500">Lives Impacted</div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-[450px]">
                        <DonateForm />
                    </div>

                </div>
            </div>
        </div>
    );
}
