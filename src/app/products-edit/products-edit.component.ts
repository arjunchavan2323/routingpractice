import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { iCanDeactivate, ienum, iproduct } from '../model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-products-edit',
  templateUrl: './products-edit.component.html',
  styleUrls: ['./products-edit.component.scss']
})
export class ProductsEditComponent implements OnInit, iCanDeactivate {
productid!:number;
productobject!:iproduct;
@ViewChild('pname')pnameref!:ElementRef;
@ViewChild('psatus')psatusref!:ElementRef
canedit:number=0
  constructor(private _route :ActivatedRoute,
    private _productservice : ProductService,
    private _router : Router
  ) { }
  CanDeactivate(): boolean | Promise<boolean> | Observable<boolean> {
    // throw new Error('Method not implemented.');
    if((this.productobject.pname !==(this.pnameref.nativeElement.value))){
      return confirm('Pls Enter Same value')
    }else{
      return true
    }
  }

  ngOnInit(): void {
    this._route.queryParams
    .subscribe((myquery:Params) => {
      this.canedit=+myquery['canedit']
    })
    this._route.params
    .subscribe((myparam:Params) => {
      this.productid=+myparam['id']
      this.productobject=this._productservice.getsingleproduct(this.productid)
    })
  
  }
updateproduct(pname:HTMLInputElement, pstatus:HTMLSelectElement){
let obj:iproduct={
pname:pname.value,
pid:this.productid,
pstatus:pstatus.value as ienum,
canreturn:this.canedit
}
this._productservice.productupdate(obj)
this._router.navigate(['/product'])
}
}
