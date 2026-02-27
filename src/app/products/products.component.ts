import { Component, OnInit } from '@angular/core';
import { iproduct } from '../model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
productid!:number;
productobject!:iproduct
  constructor(private _route : ActivatedRoute,
    private _productservice : ProductService,
    private _router :Router
  ) { }

  ngOnInit(): void {
    // this._route.data
    // .subscribe(res => {
    //   this.productobject=res['product']
    // })
    this._route.params
    .subscribe((myparam:Params) => {
      this.productid=+myparam['id']
      this.productobject=this._productservice.getsingleproduct(this.productid)
    })
  }

  gotoeditproduct(){
this._router.navigate(['edit'],{relativeTo:this._route, queryParamsHandling:'preserve'})
// this._router.navigate(['/product', this.productid, 'edit'],{queryParamsHandling:'preserve'})
  }

}
