import { getDonations, getExpenses, getProjects } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default async function ReportsPage() {
    const donations = await getDonations();
    const expenses = await getExpenses();
    const projects = await getProjects();

    // Calculate totals
    const totalIncome = donations.reduce((sum, d) => sum + d.amount, 0);
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const netBalance = totalIncome - totalExpenses;

    // Category-wise summary
    const categories = ['Education', 'Health', 'Water', 'Food', 'Medical', 'Emergency'];
    const categoryStats = categories.map(cat => {
        const income = donations.filter(d => d.category === cat).reduce((sum, d) => sum + d.amount, 0);
        const expense = expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0);
        return { category: cat, income, expense, net: income - expense };
    });

    // Project-wise summary
    const projectStats = projects.map(p => {
        const income = donations.filter(d => d.projectId === p.id).reduce((sum, d) => sum + d.amount, 0);
        const expense = expenses.filter(e => e.projectId === p.id).reduce((sum, e) => sum + e.amount, 0);
        return { ...p, income, expense, net: income - expense };
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Reports</h1>
                    <p className="text-gray-500">Comprehensive financial analysis and summaries.</p>
                </div>
                <Button variant="outline">Export PDF</Button>
            </div>

            {/* Date Range Filter */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="text-sm font-medium mb-2 block">From Date</label>
                            <Input type="date" defaultValue="2024-01-01" />
                        </div>
                        <div className="flex-1">
                            <label className="text-sm font-medium mb-2 block">To Date</label>
                            <Input type="date" defaultValue="2024-12-31" />
                        </div>
                        <Button>Apply Filter</Button>
                    </div>
                </CardContent>
            </Card>

            {/* Overall Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardContent className="p-6 text-center">
                        <div className="text-sm text-gray-500 mb-2">Total Income</div>
                        <div className="text-3xl font-bold text-green-600">Rs. {totalIncome.toLocaleString()}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 text-center">
                        <div className="text-sm text-gray-500 mb-2">Total Expenses</div>
                        <div className="text-3xl font-bold text-red-600">Rs. {totalExpenses.toLocaleString()}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 text-center">
                        <div className="text-sm text-gray-500 mb-2">Net Balance</div>
                        <div className={`text-3xl font-bold ${netBalance >= 0 ? 'text-primary' : 'text-red-600'}`}>
                            Rs. {netBalance.toLocaleString()}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Category-wise Summary */}
            <Card>
                <CardHeader>
                    <CardTitle>Category-wise Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-auto">
                        <table className="w-full">
                            <thead className="border-b">
                                <tr>
                                    <th className="text-left p-4 font-medium">Category</th>
                                    <th className="text-right p-4 font-medium">Income</th>
                                    <th className="text-right p-4 font-medium">Expenses</th>
                                    <th className="text-right p-4 font-medium">Net</th>
                                </tr>
                            </thead>
                            <tbody>
                                {categoryStats.map(stat => (
                                    <tr key={stat.category} className="border-b hover:bg-gray-50">
                                        <td className="p-4 font-medium">{stat.category}</td>
                                        <td className="p-4 text-right text-green-600">Rs. {stat.income.toLocaleString()}</td>
                                        <td className="p-4 text-right text-red-600">Rs. {stat.expense.toLocaleString()}</td>
                                        <td className={`p-4 text-right font-bold ${stat.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            Rs. {stat.net.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            {/* Project-wise Summary */}
            <Card>
                <CardHeader>
                    <CardTitle>Project-wise Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-auto">
                        <table className="w-full">
                            <thead className="border-b">
                                <tr>
                                    <th className="text-left p-4 font-medium">Project</th>
                                    <th className="text-left p-4 font-medium">Status</th>
                                    <th className="text-right p-4 font-medium">Budget</th>
                                    <th className="text-right p-4 font-medium">Income</th>
                                    <th className="text-right p-4 font-medium">Expenses</th>
                                    <th className="text-right p-4 font-medium">Remaining</th>
                                </tr>
                            </thead>
                            <tbody>
                                {projectStats.map(stat => (
                                    <tr key={stat.id} className="border-b hover:bg-gray-50">
                                        <td className="p-4 font-medium">{stat.name}</td>
                                        <td className="p-4">{stat.status}</td>
                                        <td className="p-4 text-right">Rs. {stat.budget.toLocaleString()}</td>
                                        <td className="p-4 text-right text-green-600">Rs. {stat.income.toLocaleString()}</td>
                                        <td className="p-4 text-right text-red-600">Rs. {stat.expense.toLocaleString()}</td>
                                        <td className="p-4 text-right font-bold">Rs. {(stat.budget - stat.expense).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
