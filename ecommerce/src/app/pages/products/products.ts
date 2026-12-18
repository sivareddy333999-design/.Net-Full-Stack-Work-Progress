
import { Component } from '@angular/core';

import { ProductType } from '../../../types/productType';

import { productData } from '../../../models/productModel';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class ProductsComponent {

  data: ProductType[] = productData;

}
