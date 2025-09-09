import { Component } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  product: any;

  constructor(private route: ActivatedRoute, private api:Api) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.product = await this.api.getProductsById(id);
  }
}


