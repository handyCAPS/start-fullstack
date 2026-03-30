import { Component, inject } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import {
  UploadService,
  UploadImageResponse,
} from '../../services/upload.service';
import { map, Observable } from 'rxjs';
import { Category } from '../../../interfaces/category.interface';
import { AsyncPipe } from '@angular/common';
import { CategoryFormComponent } from '../category-form/category-form.component';

@Component({
  selector: 'start-home',
  standalone: true,
  imports: [AsyncPipe, CategoryFormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  public categoryService = inject(CategoryService);
  public uploadService = inject(UploadService);

  public categories$?: Observable<Category[]> = this.categoryService
    .getCategories()
    .pipe(map((result) => (result === null ? [] : result)));

  public uploadedUrl?: string;
  public uploadError?: string;

  public async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement | null;
    const file = input?.files?.[0];

    if (!file) {
      this.uploadError = 'No file selected';
      return;
    }

    this.uploadError = undefined;

    try {
      const totalLinks = this.categoryService.getLinkCount() - 1;
      const linkId = 'linkId' + Math.round(Math.random() * totalLinks);
      this.categoryService.addImage(file, linkId).subscribe((result) => {
        console.log(' in home', result);
        console.log('linkId', linkId);
        this.uploadedUrl = result.publicUrl;
      });
    } catch (error: unknown) {
      this.uploadedUrl = undefined;
      this.uploadError = error instanceof Error ? error.message : String(error);
    }
  }
}
