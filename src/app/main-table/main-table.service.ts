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

  getFinancialData(period: Date): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/finances?period=${period}`).pipe(
      map(response => {
        response.data = this.fixResponseData(response.data)

        return response
      })
    )
  }

  fixResponseData(data: { [key: string]: string | number | Date }[]) {
    if (data.length === 0) {
      return data
    } else {
      for (let index = 0; index < data.length; index++) {
        if (data[index]["date"]) {
          data[index]["date"] = new Date(data[index]["date"])
        }
      }
      return data
    }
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
      categoryId: item.category || null,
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
    const date = new Date(value)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${date.getFullYear()}-${month}-${day}`
  }

  deleteItem(itemId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/finances/${itemId}`)
  }
}
