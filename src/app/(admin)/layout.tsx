import Link from "next/link";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r fixed h-full z-10 hidden md:block">
                <div className="h-16 flex items-center px-6 border-b">
                    <span className="text-lg font-bold text-primary">Al Qaim Admin</span>
                </div>
                <nav className="p-4 space-y-1">
                    <Link href="/admin" className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Overview
                    </Link>
                    <div className="pt-4 pb-2">
                        <span className="px-4 text-xs font-semibold text-gray-500 uppercase">Finance</span>
                    </div>
                    <Link href="/admin/income" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Income / Donations
                    </Link>
                    <Link href="/admin/expenses" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Expenses
                    </Link>
                    <div className="pt-4 pb-2">
                        <span className="px-4 text-xs font-semibold text-gray-500 uppercase">Management</span>
                    </div>
                    <Link href="/admin/projects" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Projects
                    </Link>
                    <Link href="/admin/categories" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Categories
                    </Link>
                    <Link href="/admin/reports" className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-green-50 hover:text-green-700">
                        Reports
                    </Link>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8 sticky top-0 z-10">
                    <h1 className="text-xl font-semibold">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-gray-500">Super Admin</div>
                        <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">A</div>
                    </div>
                </header>
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
