import { getDashboardStats } from '@/app/actions';
import StatCard from '@/components/dashboard/StatCard';
import { IncomeExpenseChart, CategoryPieChart } from '@/components/dashboard/Charts';
import { Wallet, TrendingUp, TrendingDown, LayoutList, CheckCircle, Clock } from 'lucide-react';

export default async function AdminDashboard() {
    const stats = await getDashboardStats();

    // Format currency
    const fmt = (n: number) => `Rs. ${n.toLocaleString()}`;

    // Mock data for charts (in a real app, aggregation would happen in actions)
    const chartData = [
        { name: 'Jan', income: 4000, expense: 2400 },
        { name: 'Feb', income: 3000, expense: 1398 },
        { name: 'Mar', income: 9800, expense: 8000 },
        { name: 'Apr', income: 2780, expense: 3908 },
        { name: 'May', income: 1890, expense: 4800 },
        { name: 'Jun', income: 2390, expense: 3800 },
    ];

    const pieData = [
        { name: 'Education', value: 400 },
        { name: 'Health', value: 300 },
        { name: 'Water', value: 300 },
        { name: 'Food', value: 200 },
    ];

    return (
        <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Income" value={fmt(stats.totalIncome)} icon={<TrendingUp />} trend="+12% this month" />
                <StatCard title="Total Expenses" value={fmt(stats.totalExpenses)} icon={<TrendingDown />} trend="+5% this month" />
                <StatCard title="Net Balance" value={fmt(stats.balance)} icon={<Wallet />} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Active Projects" value={stats.activeProjects.toString()} icon={<LayoutList />} />
                <StatCard title="Completed" value={stats.completedProjects.toString()} icon={<CheckCircle />} />
                <StatCard title="Pending" value={stats.pendingProjects.toString()} icon={<Clock />} />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold mb-6">Income vs Expense Trend</h3>
                    <IncomeExpenseChart data={chartData} />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-semibold mb-6">Category Distribution</h3>
                    <CategoryPieChart data={pieData} />
                </div>
            </div>
        </div>
    );
}
