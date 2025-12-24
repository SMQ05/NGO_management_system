import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Plus, Trash2 } from 'lucide-react';

// This would normally come from the database
const categories = [
    { id: 1, name: 'Education', subCategories: ['School Fee', 'Books & Supplies', 'Scholarships', 'Uniforms'] },
    { id: 2, name: 'Health', subCategories: ['Surgery', 'Medicine', 'Medical Equipment', 'Doctor Fees'] },
    { id: 3, name: 'Water', subCategories: ['Water Well', 'Filtration Plant', 'Water Tanker', 'Plumbing'] },
    { id: 4, name: 'Food', subCategories: ['Ration', 'Cooked Meals', 'Food Basket', 'Monthly Support'] },
    { id: 5, name: 'Medical', subCategories: ['Free Camp', 'Eye Camp', 'Dental Camp', 'General Checkup'] },
    { id: 6, name: 'Emergency', subCategories: ['Flood Relief', 'Earthquake', 'Winter Relief', 'Shelter'] },
];

export default function CategoriesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Categories & Sub-Categories</h1>
                    <p className="text-gray-500">Manage donation and expense categories.</p>
                </div>
                <Button><Plus className="mr-2 h-4 w-4" /> Add Category</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categories.map((category) => (
                    <Card key={category.id}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                            <CardTitle className="text-xl">{category.name}</CardTitle>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm">Edit</Button>
                                <Button variant="destructive" size="sm"><Trash2 className="h-4 w-4" /></Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-sm font-semibold text-gray-600">Sub-Categories</span>
                                    <Button variant="ghost" size="sm" className="text-primary">+ Add Sub</Button>
                                </div>
                                <div className="space-y-1">
                                    {category.subCategories.map((sub, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-2 rounded hover:bg-gray-50 group">
                                            <span className="text-sm">{sub}</span>
                                            <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 h-7 w-7 p-0">
                                                <Trash2 className="h-3 w-3 text-red-500" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
