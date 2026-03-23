import { Injectable } from '@angular/core';
import {
  CanActivate,
  Router,
  UrlTree,
  ActivatedRouteSnapshot,
  RouterStateSnapshot
} from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
      return this.router.createUrlTree(['/login']);
    }
    // Decode JWT to get user role
    const payload = accessToken.split('.')[1];
    try {
      const decoded = JSON.parse(atob(payload));
      const userRole = decoded.role;
      const allowedRoles = route.data['roles'] as string[];
      if (allowedRoles && allowedRoles.includes(userRole)) {
        return true;
      } else {
        // If logged in but not allowed, redirect to 404
        return this.router.createUrlTree(['/not-found']);
      }
    } catch (e) {
      return this.router.createUrlTree(['/login']);
    }
  }
}
