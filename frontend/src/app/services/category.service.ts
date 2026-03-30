import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Category } from '../../interfaces/category.interface';
import MockCategories from '../../../mock-data/mock-categories';
import { UploadImageResponse, UploadService } from './upload.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly CategorySubject = new BehaviorSubject<Category[] | null>(
    null,
  );

  constructor(
    private readonly uploadService: UploadService,
    private readonly api: HttpClient,
  ) {}

  public getCategories(): Observable<Category[] | null> {
    if (this.CategorySubject.getValue() === null) {
      this.api
        .get<{ categories: Category[] }>(environment.apiBase + '/categories')
        .subscribe(({ categories }) => {
          console.log('categories', categories);
          this.CategorySubject.next(categories);
        });
    }

    return this.CategorySubject.asObservable();
  }

  public addCategory(category: Category): Observable<boolean> {
    return this.api
      .post<{ success: boolean; insertId: number }>(
        environment.apiBase + '/category/add',
        category,
      )
      .pipe(
        map(({ success, insertId }) => {
          if (success) {
            const oldCats = this.CategorySubject.getValue() ?? [];
            const newValues = [...oldCats, { ...category, id: insertId }];
            newValues.sort((catA, catB) => catA.order - catB.order);
            this.CategorySubject.next(newValues);
          }
          return success;
        }),
      );
  }

  public addImage(
    image: File,
    linkId?: string,
  ): Observable<UploadImageResponse> {
    return this.uploadService.uploadImage(image).pipe(
      tap(({ path, publicUrl }) => {
        const currentCats = this.CategorySubject.getValue();
        const newCats = currentCats?.map((cat) => ({
          ...cat,
          links: cat.links?.map((link, i) =>
            link.id !== linkId ? link : { ...link, imageUrl: publicUrl },
          ),
        }));
        this.CategorySubject.next(newCats || []);
      }),
    );
  }

  public getLinkCount(): number {
    const catValue = this.CategorySubject.getValue();
    if (!catValue?.length) {
      return 0;
    }
    return catValue.reduce((prev, curr) => {
      return prev + (curr.links?.length || 0);
    }, 0);
  }
}
