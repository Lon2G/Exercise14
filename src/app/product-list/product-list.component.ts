import { Component } from '@angular/core';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  categoryId: string = '';
  categoryName: string = '';
  currentCategory: any = null;
  products: any[] = [];

  constructor(private productService: ProductService) { }

  searchByCategory() {
    if (this.categoryId) {
      this.currentCategory = this.productService.getCategoryById(this.categoryId);
    } else if (this.categoryName) {
      this.currentCategory = this.productService.getCategoryByName(this.categoryName);
    }

    if (this.currentCategory) {
      this.products = this.currentCategory.Products;
    } else {
      this.products = [];
      alert('Category not found!');
    }
  }

  showAllCategories() {
    const allCategories = this.productService.getAllCategories();
    this.products = [];
    allCategories.forEach((cat: any) => {
      this.products = this.products.concat(cat.Products);
    });
  }
}
