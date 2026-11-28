import { HttpClient } from '@angular/common/http';
import { Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { DropdownField } from '../interfaces/dropdownField';
import { tap } from 'rxjs/internal/operators/tap';
import { capitalize } from '../utils/functions';
import { IItemType } from '../interfaces/itemType';

@Injectable({
  providedIn: 'root'
})
export class ExpenseTypeService {
  private api = environment.apiUrl;
  private expenseTypeSignal: WritableSignal<DropdownField[]> = signal([]);
  readonly showExpenseTypeSignal = this.expenseTypeSignal.asReadonly();

  constructor(
    private http: HttpClient
  ) { }

  setupExpenseTypes() {
    this.http.get<IItemType[]>(`${this.api}/api/itemType`).pipe(tap((response: IItemType[]) => {
      this.expenseTypeSignal.set(response.map((item) => ({ name: capitalize(item.name), code: item.name })));
    })).subscribe();
  }
}
