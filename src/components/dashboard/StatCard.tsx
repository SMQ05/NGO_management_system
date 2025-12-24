export default function StatCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend?: string }) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
                {trend && <p className="text-xs text-green-600 mt-1 flex items-center">{trend}</p>}
            </div>
            <div className="h-12 w-12 bg-green-50 rounded-full flex items-center justify-center text-primary text-xl">
                {icon}
            </div>
        </div>
    );
}
