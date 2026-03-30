import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Category } from '../../interfaces/category.interface';
import MockCategories from '../../../mock-data/mock-categories';
import { UploadService } from './upload.service';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly CategorySubject = new BehaviorSubject<Category[] | null>(
    null,
  );

  constructor(private readonly uploadService: UploadService) {}

  public getCategories(): Observable<Category[] | null> {
    if (this.CategorySubject.getValue() === null) {
      console.log('MockCategories', MockCategories);
      this.CategorySubject.next(MockCategories);
    }

    return this.CategorySubject.asObservable();
  }

  public addImage(
    image: File,
    linkId?: string,
  ): Observable<{ path: string; publicUrl: string }> {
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
