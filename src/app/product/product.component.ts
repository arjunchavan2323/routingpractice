import { Component, OnInit } from '@angular/core';
import { iproduct } from '../model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
productInfo:Array<iproduct>=[];
selectedid!:number
  constructor(private _productservice : ProductService) { }

  ngOnInit(): void {
    this.productInfo=this._productservice.allproduct()
    this.selectedid=this.productInfo[0].pid
  }

}
