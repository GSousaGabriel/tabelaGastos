import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Expense } from './types/payloadExpense';
import { SavedItem } from './types/savedItem';

@Injectable({
  providedIn: 'root'
})
export class MainTableService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(
    private http: HttpClient
  ) { }

  getFinancialData(period: Date): Observable<Expense[]> {
    const yearMonth = `${period.getFullYear()}-${String(period.getMonth() + 1).padStart(2, '0')}`;
    return this.http.get<Expense[]>(`${this.apiUrl}/items?period=${yearMonth}`).pipe(
      map(items => items.map(item => ({
        ...item,
        dueDate: item.dueDate && this.parseLocalDate(item.dueDate),
      })))
    )
  }

  saveItem(item: Expense): Observable<SavedItem> {
    return isNaN(Number(item.id))
      ? this.http.put<SavedItem>(`${this.apiUrl}/items/${item.id}`, this.toUpdatePayload(item))
      : this.http.post<SavedItem>(`${this.apiUrl}/items`, this.toCreatePayload(item))
  }

  private toCreatePayload(item: Expense) {
    return {
      ...this.toUpdatePayload(item),
      installmentTotal: item.installmentNumber || 1,
    }
  }

  // PUT /api/items/{id}
  private toUpdatePayload(item: Expense) {
    return {
      itemType: item.itemType,
      categoryId: item.categoryId || null,
      itemValue: item.itemValue,
      dueDate: this.toLocalDate(item.dueDate),
      paid: !!item.paid,
      fixed: !!item.fixed,
    }
  }

  // Backend expects a plain date (yyyy-MM-dd), not a UTC timestamp that could shift the day.
  private toLocalDate(value: Date | string): string | null {
    if (!value) {
      return null
    }
    const date = this.parseLocalDate(value)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${day}`
  }

  // new Date('yyyy-MM-dd') means UTC midnight, which is the previous day west of UTC.
  // Take only the calendar day and build it in local time.
  private parseLocalDate(value: Date | string): Date {
    if (value instanceof Date) {
      return value
    }
    const [year, month, day] = value.slice(0, 10).split('-').map(Number)
    return new Date(year, month - 1, day)
  }

  deleteItem(itemId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/items/${itemId}`)
  }
}
