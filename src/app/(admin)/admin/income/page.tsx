import { getDonations } from '@/app/actions';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Plus, Download } from 'lucide-react';
import Link from 'next/link';

export default async function IncomePage() {
    const donations = await getDonations();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Income / Donations</h1>
                    <p className="text-gray-500">Manage all incoming donations.</p>
                </div>
                <div className="flex gap-2">
                    {/* In a real app, this would open a modal or go to a new page */}
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Export</Button>
                    <Link href="/admin/income/new">
                        <Button><Plus className="mr-2 h-4 w-4" /> Add Donation</Button>
                    </Link>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Donations</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Donor</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Category</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Method</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Amount</th>
                                    <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {donations.map((d) => (
                                    <tr key={d.id} className="border-b transition-colors hover:bg-muted/50">
                                        <td className="p-4 align-middle font-medium">
                                            <div>{d.donorName}</div>
                                            <div className="text-xs text-gray-500">{d.phone}</div>
                                        </td>
                                        <td className="p-4 align-middle">{d.category}</td>
                                        <td className="p-4 align-middle">{d.paymentMethod}</td>
                                        <td className="p-4 align-middle">{d.date}</td>
                                        <td className="p-4 align-middle text-right font-bold text-green-600">Rs. {d.amount.toLocaleString()}</td>
                                        <td className="p-4 align-middle text-right">
                                            <Button variant="ghost" size="sm">Edit</Button>
                                        </td>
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
