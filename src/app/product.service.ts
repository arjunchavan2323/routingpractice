import { Injectable } from '@angular/core';
import { ienum, iproduct } from './model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor() { }


  ProductArray:Array<iproduct>=[
    {
      pname:'Samsung M31s',
      canreturn:1,
      pid:1,
      pstatus:ienum.inprogress
    },
     {
      pname:'VIVO Y20',
     canreturn:0,
      pid:2,
      pstatus:ienum.dicepatch
    },
     {
      pname:'Iphone XR',
     canreturn:1,
      pid:3,
      pstatus:ienum.deliver
    },
  ];

  allproduct(){
    return this.ProductArray
  }

  getsingleproduct(id:number):iproduct{
    return this.ProductArray.find(obj => (obj.pid===id))!
  }

  productupdate(product:iproduct){
    this.ProductArray.forEach(obj => {
      if(obj.pid===product.pid){
        obj.pstatus=product.pstatus,
        obj.pname=product.pname
      }
    })
  }
}
