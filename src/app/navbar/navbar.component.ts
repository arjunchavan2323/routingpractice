import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
userrole:string='admin'
  constructor(private _authservice : AuthService) { }

  ngOnInit(): void {
  }

  login(){
this._authservice.logout()
  }

}
