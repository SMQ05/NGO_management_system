export type Category = 'Education' | 'Health' | 'Water' | 'Food' | 'Medical' | 'Emergency';

export type PaymentMethod = 'Cash' | 'Bank' | 'Online';

export interface Donation {
    id: string;
    donorName: string;
    phone: string;
    email?: string;
    whatsapp?: string;
    amount: number;
    paymentMethod: PaymentMethod;
    category: Category;
    projectId?: string; // Optional link to a specific project
    date: string;
    receiptUrl?: string;
}

export interface Expense {
    id: string;
    receiverName: string;
    contact: string;
    amount: number;
    paymentMethod: PaymentMethod;
    category: Category;
    projectId?: string;
    purpose: string;
    date: string;
    receiptUrl?: string;
}

export type ProjectStatus = 'Active' | 'Completed' | 'Pending';

export interface ProjectPhase {
    id: string;
    name: string;
    isCompleted: boolean;
}

export interface Project {
    id: string;
    name: string;
    description: string;
    category: Category;
    budget: number;
    startDate: string;
    endDate?: string;
    status: ProjectStatus;
    phases: ProjectPhase[];
    progress: number; // 0-100
    imageUrl?: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'super_admin' | 'admin';
    passwordHash: string; // In a real app, this would be hashed.
}

export interface DatabaseSchema {
    donations: Donation[];
    expenses: Expense[];
    projects: Project[];
    users: User[];
}
