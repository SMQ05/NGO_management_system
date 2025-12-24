import fs from 'fs';
import path from 'path';
import { DatabaseSchema, Donation, Expense, Project, User } from './types';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

// Helper to read DB
function readDb(): DatabaseSchema {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist, return empty structure
        return { donations: [], expenses: [], projects: [], users: [] };
    }
}

// Helper to write DB
function writeDb(data: DatabaseSchema) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export const db = {
    // Donations
    getDonations: () => readDb().donations,
    addDonation: (donation: Donation) => {
        const data = readDb();
        data.donations.push(donation);
        writeDb(data);
        return donation;
    },

    // Expenses
    getExpenses: () => readDb().expenses,
    addExpense: (expense: Expense) => {
        const data = readDb();
        data.expenses.push(expense);
        writeDb(data);
        return expense;
    },

    // Projects
    getProjects: () => readDb().projects,
    addProject: (project: Project) => {
        const data = readDb();
        data.projects.push(project);
        writeDb(data);
        return project;
    },
    updateProject: (id: string, updates: Partial<Project>) => {
        const data = readDb();
        const index = data.projects.findIndex(p => p.id === id);
        if (index !== -1) {
            data.projects[index] = { ...data.projects[index], ...updates };
            writeDb(data);
            return data.projects[index];
        }
        return null;
    },

    // Users
    getUserByEmail: (email: string) => {
        return readDb().users.find(u => u.email === email);
    }
};
