import { Component, inject, input, model } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Category } from '../../../interfaces/category.interface';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'start-category-form',
  imports: [FormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css',
})
export class CategoryFormComponent {
  public category = model<Category>({
    name: '',
    order: 0,
    excludeFromBestof: false,
  });

  private readonly categoryService = inject(CategoryService);

  public saveError: boolean = false;

  public saveCategory(form: NgForm) {
    this.categoryService.addCategory(this.category()).subscribe((result) => {
      if (result) {
        form.resetForm();
      }
      this.saveError = !result;
    });
  }

  public updateField<K extends keyof Category>(field: K, value: Category[K]) {
    this.category.update((prev) => ({ ...prev, [field]: value }));
  }
}
