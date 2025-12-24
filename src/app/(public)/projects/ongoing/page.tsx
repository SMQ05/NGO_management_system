import { getProjects } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';

export default async function OngoingProjectsPage() {
    const allProjects = await getProjects();
    const projects = allProjects.filter(p => p.status === 'Active');

    return (
        <div className="py-16 bg-gray-50 min-h-screen">
            <div className="container">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Ongoing Projects</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Projects currently under implementation. Track their real-time progress.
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
                                    ) : <span className="text-4xl opacity-20">🚧</span>}
                                </div>
                                <div className="absolute top-4 right-4">
                                    <Badge className="bg-blue-500 text-white">In Progress</Badge>
                                </div>
                            </div>
                            <CardContent className="pt-6">
                                <div className="mb-2">
                                    <span className="text-xs font-bold tracking-wider text-primary uppercase">{p.category}</span>
                                </div>
                                <h3 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">{p.name}</h3>
                                <p className="text-gray-600 text-sm mb-6 line-clamp-2 h-10">{p.description}</p>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs font-semibold text-gray-500 uppercase tracking-wide">
                                        <span>Progress</span>
                                        <span>{p.progress}%</span>
                                    </div>
                                    <ProgressBar value={p.progress} className="h-2 bg-gray-100" />
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center text-sm">
                                    <div className="flex flex-col">
                                        <span className="text-gray-400 text-xs">Budget</span>
                                        <span className="font-bold text-gray-900">Rs. {p.budget.toLocaleString()}</span>
                                    </div>
                                    <div className="flex flex-col text-right">
                                        <span className="text-gray-400 text-xs">Phases</span>
                                        <span className="font-bold text-gray-900">{p.phases.filter(ph => ph.isCompleted).length}/{p.phases.length}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
