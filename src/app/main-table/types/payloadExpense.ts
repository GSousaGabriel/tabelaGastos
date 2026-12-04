export type Expense = {
    [key: string]: string | number | Date | boolean;
    id: string;
    itemType: string;
    fixed: boolean;
    paid: boolean;
    installmentTotal: number;
    installmentNumber: number;
    categoryId: string;
    dueDate: Date;
    itemValue: number;
}
