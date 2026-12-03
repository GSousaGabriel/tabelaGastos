export type Expense = {
    [key: string]: string | number | Date | boolean;
    id: string;
    itemType: string;
    fixed: boolean;
    paid: boolean;
    installmentTotal: number;
    installmentNumber: number;
    category: string;
    dueDate: Date;
    itemValue: number;
}
