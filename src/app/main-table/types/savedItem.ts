/** What the backend returns after POST/PUT /api/items (FinanceItemResponseDTO). */
export type SavedItem = {
    id: string;
    itemType: string;
    categoryId: string | null;
    itemValue: number;
    currency: string;
    dueDate: string;
    paid: boolean;
    fixed: boolean;
    installmentNumber: number;
    installmentTotal: number;
}
