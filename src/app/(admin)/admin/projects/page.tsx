import { getProjects } from '@/app/actions';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default async function ProjectsPage() {
    const projects = await getProjects();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
                    <p className="text-gray-500">Manage development projects and their phases.</p>
                </div>
                <Link href="/admin/projects/new">
                    <Button><Plus className="mr-2 h-4 w-4" /> Create Project</Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                    <Link key={p.id} href={`/admin/projects/${p.id}`}>
                        <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                            <div className="h-40 bg-gray-100 relative">
                                {/* Simulated Image */}
                                <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-gray-200">
                                    {p.imageUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover rounded-t-xl" />
                                    ) : 'No Image'}
                                </div>
                                <div className="absolute top-4 right-4">
                                    <Badge variant={p.status === 'Completed' ? 'success' : p.status === 'Active' ? 'default' : 'secondary'}>
                                        {p.status}
                                    </Badge>
                                </div>
                            </div>
                            <CardContent className="pt-6">
                                <div className="mb-2 text-sm text-gray-500">{p.category}</div>
                                <h3 className="font-bold text-lg mb-2">{p.name}</h3>
                                <p className="text-sm text-gray-600 line-clamp-2 mb-4">{p.description}</p>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>Progress</span>
                                        <span className="font-semibold">{p.progress}%</span>
                                    </div>
                                    <ProgressBar value={p.progress} />
                                </div>

                                <div className="mt-4 pt-4 border-t flex justify-between text-sm text-gray-500">
                                    <div>Budget: Rs. {p.budget.toLocaleString()}</div>
                                    <div>Phases: {p.phases.filter(ph => ph.isCompleted).length}/{p.phases.length}</div>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}
