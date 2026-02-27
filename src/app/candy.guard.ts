import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanDeactivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { iCanDeactivate } from './model';

@Injectable({
  providedIn: 'root'
})
export class CandyGuard implements CanDeactivate<iCanDeactivate> {
  canDeactivate(
    component: iCanDeactivate,
    currentRoute: ActivatedRouteSnapshot,
    currentState: RouterStateSnapshot,
    nextState?: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return component.CanDeactivate();
  }
  
}
