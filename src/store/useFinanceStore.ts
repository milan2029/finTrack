import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Transaction, Budget, SavingsGoal, Investment, NetWorthEntry } from "@/types";
import {
  mockTransactions,
  mockBudgets,
  mockSavingsGoals,
  mockInvestments,
  mockNetWorthEntries,
} from "@/data/mockData";

interface FinanceState {
  transactions: Transaction[];
  budgets: Budget[];
  savingsGoals: SavingsGoal[];
  investments: Investment[];
  netWorthEntries: NetWorthEntry[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  addBudget: (b: Omit<Budget, "id">) => void;
  updateBudget: (id: string, b: Partial<Budget>) => void;
  deleteBudget: (id: string) => void;
  updateSavingsGoal: (id: string, g: Partial<SavingsGoal>) => void;
  addSavingsGoal: (g: Omit<SavingsGoal, "id">) => void;
  deleteSavingsGoal: (id: string) => void;
  addInvestment: (i: Omit<Investment, "id">) => void;
  updateInvestment: (id: string, i: Partial<Investment>) => void;
  deleteInvestment: (id: string) => void;
  addNetWorthEntry: (e: Omit<NetWorthEntry, "id">) => void;
  deleteNetWorthEntry: (id: string) => void;
  getTotalBalance: () => number;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
  getSavingsRate: () => number;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      budgets: mockBudgets,
      savingsGoals: mockSavingsGoals,
      investments: mockInvestments,
      netWorthEntries: mockNetWorthEntries,

      addTransaction: (t) =>
        set((state) => ({
          transactions: [
            { ...t, id: crypto.randomUUID() },
            ...state.transactions,
          ],
        })),

      updateTransaction: (id, t) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.id === id ? { ...tx, ...t } : tx
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((tx) => tx.id !== id),
        })),

      addBudget: (b) =>
        set((state) => ({
          budgets: [...state.budgets, { ...b, id: crypto.randomUUID() }],
        })),

      updateBudget: (id, b) =>
        set((state) => ({
          budgets: state.budgets.map((budget) =>
            budget.id === id ? { ...budget, ...b } : budget
          ),
        })),

      deleteBudget: (id) =>
        set((state) => ({
          budgets: state.budgets.filter((b) => b.id !== id),
        })),

      updateSavingsGoal: (id, g) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.map((goal) =>
            goal.id === id ? { ...goal, ...g } : goal
          ),
        })),

      addSavingsGoal: (g) =>
        set((state) => ({
          savingsGoals: [...state.savingsGoals, { ...g, id: crypto.randomUUID() }],
        })),

      deleteSavingsGoal: (id) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.filter((g) => g.id !== id),
        })),

      addInvestment: (i) =>
        set((state) => ({
          investments: [{ ...i, id: crypto.randomUUID() }, ...state.investments],
        })),

      updateInvestment: (id, i) =>
        set((state) => ({
          investments: state.investments.map((inv) =>
            inv.id === id ? { ...inv, ...i } : inv
          ),
        })),

      deleteInvestment: (id) =>
        set((state) => ({
          investments: state.investments.filter((i) => i.id !== id),
        })),

      addNetWorthEntry: (e) =>
        set((state) => ({
          netWorthEntries: [{ ...e, id: crypto.randomUUID() }, ...state.netWorthEntries],
        })),

      deleteNetWorthEntry: (id) =>
        set((state) => ({
          netWorthEntries: state.netWorthEntries.filter((e) => e.id !== id),
        })),

      getTotalBalance: () => {
        const { transactions } = get();
        return transactions.reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === "income")
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return Math.abs(
          transactions
            .filter((t) => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0)
        );
      },

      getSavingsRate: () => {
        const income = get().getTotalIncome();
        const expenses = get().getTotalExpenses();
        if (income === 0) return 0;
        return ((income - expenses) / income) * 100;
      },
    }),
    { name: "fintrack-store" }
  )
);
