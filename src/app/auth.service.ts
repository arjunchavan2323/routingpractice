import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
isloginstatus:boolean=false
  constructor(private _router :Router) { }


  isthentication():Promise<boolean>{
    return new Promise((resolve, reject) => {
      if(localStorage.getItem('token')){
        this.isloginstatus=true
      }else{
        this.isloginstatus=false
      }
      resolve(this.isloginstatus)
    })
  }

  login(username:string, password:string){
    if(username==='jhon' && password==='doe'){
      localStorage.setItem('token', 'jwt')
      localStorage.setItem('userrole', 'admin')
        this.isloginstatus=true

      this._router.navigate(['/home'])
    }
    // this.isloginstatus=true
  }

  logout(){
    this.isloginstatus=false
    localStorage.removeItem('token')
    localStorage.removeItem('userrole')
    this._router.navigate(['/'])
  }

  islogreturn(){
    return this.isloginstatus
  }
}
