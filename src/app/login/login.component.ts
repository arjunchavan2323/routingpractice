import { Component, OnInit } from '@angular/core';
import { NgIf } from "../../../node_modules/@angular/common/index";
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  
 

})
export class LoginComponent implements OnInit {
isloginshow:boolean=false
  constructor(private _authservice : AuthService) { }

  ngOnInit(): void {
  }


  loginbtn(Username:HTMLInputElement, password:HTMLInputElement){
     this._authservice.login(Username.value, password.value)
  }

}
