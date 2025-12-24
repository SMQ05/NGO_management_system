import { getProjects } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle } from 'lucide-react';

export default async function CompletedProjectsPage() {
    const allProjects = await getProjects();
    const projects = allProjects.filter(p => p.status === 'Completed');

    return (
        <div className="py-16 bg-white min-h-screen">
            <div className="container">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Completed Projects</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Successfully completed initiatives that made a real difference in people&apos;s lives.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((p) => (
                        <Card key={p.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-0 shadow-md">
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-300">
                                    {p.imageUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : <span className="text-4xl opacity-20">✓</span>}
                                </div>
                                <div className="absolute top-4 right-4">
                                    <Badge variant="success" className="flex items-center gap-1">
                                        <CheckCircle className="h-3 w-3" /> Completed
                                    </Badge>
                                </div>
                            </div>
                            <CardContent className="pt-6">
                                <div className="mb-2">
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">{p.category}</span>
                                </div>
                                <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">{p.name}</h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-2 h-10">{p.description}</p>

                                <div className="bg-green-50 rounded-lg p-4 mb-4">
                                    <div className="flex items-center justify-center gap-2 text-green-700">
                                        <CheckCircle className="h-5 w-5" />
                                        <span className="font-semibold">100% Complete</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-sm text-gray-500">
                                    <div>Budget: <span className="font-bold text-gray-900">Rs. {p.budget.toLocaleString()}</span></div>
                                    {p.endDate && <div>Done: {p.endDate}</div>}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
