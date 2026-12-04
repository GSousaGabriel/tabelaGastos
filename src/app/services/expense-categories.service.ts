import { Injectable, WritableSignal, signal } from '@angular/core';
import { DropdownField } from '../interfaces/dropdownField';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/internal/operators/tap';
import { environment } from '../../environments/environment';
import { ICategory } from '../interfaces/category';
import { EItemType } from '../interfaces/itemType';
import { capitalize, toDropDownField } from '../utils/functions';

@Injectable({
  providedIn: 'root'
})
export class ExpenseCategoriesService {
  private api = environment.apiUrl;
  private categorySignal: WritableSignal<{ [key: string]: DropdownField[] }> = signal({
    [EItemType.EXPENSE]: [],
    [EItemType.INCOME]: []
  });
  readonly showCategorySignal = this.categorySignal.asReadonly();

  constructor(
    private http: HttpClient
  ) {
    this.setupCategories();
  }

  setCategories(newValue: DropdownField[], type: string) {
    this.categorySignal.update(current => {
      current[type] = newValue;
      return current
    });
  }

  updateCategories(newCategories: DropdownField[], type: string) {
    this.categorySignal.update(current => {
      current[type] = [...current[type], ...newCategories];
      return current;
    });
  }

  setupCategories() {
    this.http.get<ICategory[]>(`${this.api}/api/categories`).pipe(tap((response: ICategory[]) => {
      this.categorySignal.set({
        [EItemType.EXPENSE]: response.filter((category) => category.itemType === EItemType.EXPENSE).map((category) => toDropDownField(category)),
        [EItemType.INCOME]: response.filter((category) => category.itemType === EItemType.INCOME).map((category) => toDropDownField(category))
      });
    })).subscribe();
  }
}
