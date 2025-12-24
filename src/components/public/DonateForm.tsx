'use client';

import { useState } from 'react';
import { addDonation } from '@/app/actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Donation } from '@/lib/types';

export default function DonateForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);

        // Construct donation object
        const donation: Donation = {
            id: Math.random().toString(36).substr(2, 9), // Client-side ID gen for demo
            donorName: formData.get('name') as string,
            phone: formData.get('phone') as string,
            email: formData.get('email') as string,
            whatsapp: formData.get('whatsapp') as string,
            amount: Number(formData.get('amount')),
            category: formData.get('category') as any,
            paymentMethod: 'Online', // Default for web form
            date: new Date().toISOString().split('T')[0],
            receiptUrl: '', // No file upload in public demo form for simplicity
        };

        try {
            await addDonation(donation);
            setSuccess(true);
            e.currentTarget.reset();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    if (success) {
        return (
            <div className="bg-green-50 text-green-800 p-8 rounded-xl text-center border border-green-200">
                <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                <p>Your donation has been recorded successfully.</p>
                <p className="text-sm mt-4 text-green-600">The admin panel is updated instantly.</p>
                <Button onClick={() => setSuccess(false)} variant="outline" className="mt-6 bg-white">
                    Make Another Donation
                </Button>
            </div>
        );
    }

    return (
        <Card className="border-0 shadow-xl overflow-hidden">
            <div className="bg-primary p-6 text-white text-center">
                <h3 className="text-xl font-bold">Secure Donation</h3>
                <p className="text-green-100 text-sm">Your contribution changes lives.</p>
            </div>
            <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                            <Input id="name" name="name" placeholder="John Doe" required />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                            <Input id="phone" name="phone" placeholder="+92 300 1234567" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">Email (Optional)</label>
                            <Input id="email" name="email" type="email" placeholder="john@example.com" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="whatsapp" className="text-sm font-medium">WhatsApp (Optional)</label>
                            <Input id="whatsapp" name="whatsapp" placeholder="+92 300 1234567" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="amount" className="text-sm font-medium">Donation Amount (PKR)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-gray-500 font-bold">Rs.</span>
                            <Input id="amount" name="amount" type="number" className="pl-10 text-lg font-bold" placeholder="5000" min="100" required />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="category" className="text-sm font-medium">Donation For</label>
                        <select
                            id="category"
                            name="category"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            required
                        >
                            <option value="Education">Education</option>
                            <option value="Health">Health</option>
                            <option value="Water">Water Wells</option>
                            <option value="Food">Food / Ration</option>
                            <option value="Medical">Medical Camps</option>
                            <option value="Emergency">Emergency Relief</option>
                        </select>
                    </div>

                    <Button type="submit" className="w-full h-12 text-lg font-bold mt-4" disabled={loading}>
                        {loading ? 'Processing...' : 'Donate Now'}
                    </Button>

                    <p className="text-xs text-center text-gray-400 mt-4">
                        This is a demo form. No actual payment is processed. <br />
                        Record is added to the Admin Panel immediately.
                    </p>
                </form>
            </CardContent>
        </Card>
    );
}
