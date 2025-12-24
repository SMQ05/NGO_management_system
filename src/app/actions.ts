'use server';

import { db } from '@/lib/db';
import { Donation, Expense, Project } from '@/lib/types';
import { revalidatePath } from 'next/cache';

// Donations
export async function getDonations() {
    return db.getDonations();
}

export async function addDonation(data: Donation) {
    const result = db.addDonation(data);
    revalidatePath('/admin/income');
    revalidatePath('/'); // Update home dashboard if needed
    return result;
}

// Expenses
export async function getExpenses() {
    return db.getExpenses();
}

export async function addExpense(data: Expense) {
    const result = db.addExpense(data);
    revalidatePath('/admin/expenses');
    return result;
}

// Projects
export async function getProjects() {
    return db.getProjects();
}

export async function addProject(data: Project) {
    const result = db.addProject(data);
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return result;
}

export async function updateProject(id: string, data: Partial<Project>) {
    const result = db.updateProject(id, data);
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return result;
}

// Stats for Dashboard
export async function getDashboardStats() {
    const income = db.getDonations().reduce((sum, d) => sum + d.amount, 0);
    const expenses = db.getExpenses().reduce((sum, e) => sum + e.amount, 0);
    const projects = db.getProjects();

    return {
        totalIncome: income,
        totalExpenses: expenses,
        balance: income - expenses,
        activeProjects: projects.filter(p => p.status === 'Active').length,
        completedProjects: projects.filter(p => p.status === 'Completed').length,
        pendingProjects: projects.filter(p => p.status === 'Pending').length,
    };
}
