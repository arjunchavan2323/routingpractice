import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { iproduct } from './model';
import { Observable } from 'rxjs';
import { ProductService } from './product.service';

@Injectable({
  providedIn: 'root'
})
export class UsersolveService  implements Resolve <iproduct>{
productid!:number
  constructor(private _productservice : ProductService) { }
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): iproduct | Observable<iproduct> | Promise<iproduct> {
    // throw new Error('Method not implemented.');
    let productid=+route.params['id']
    return this._productservice.getsingleproduct(productid)
  }
}
