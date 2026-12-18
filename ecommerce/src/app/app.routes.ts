import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import {About} from './pages/about/about';
import { Cart } from'./pages/cart/cart';
import {Contact} from './pages/contact/contact';
import { Dashboard }  from './pages/dashboard/dashboard';
import { ProductsComponent } from './pages/products/products';
import { userauthGuard } from './guards/userauth-guard';
import { Unauthorized } from './components/unauthorized/unauthorized';
import { Component } from '@angular/core';
import { NotFound } from './components/not-found/not-found';
import { Settings } from './pages/profile/settings/settings';
import { Privacy } from './pages/profile/privacy/privacy';
import { Theme } from './pages/profile/theme/theme';
import { Profile } from './pages/profile/profile';



export const routes: Routes = [
    {path:"",redirectTo:"login",pathMatch:'full' },
    {path:"register",component:Register},
    {path:"login",component:Login},
    { path:"about",component:About},
    {path:"profile",
        canActivate:[userauthGuard],
        data:{role:["user,admin"]},
       
      children:[
    { path:"settings",component:Settings },
    { path:"privacy",component:Privacy },
    { path:"theme",component:Theme},
    ],component:Profile},
    { path:"cart",component:Cart},
    { path :"contact",
        canActivate:[userauthGuard],
        data:{role:["user"]},
        component:Contact},
    {path:"dashboard",
          canActivate:[userauthGuard],
          data:{role:["admin"]},
          component:Dashboard},
    { path: 'products', component: ProductsComponent },
    {path:"unathorized",component:Unauthorized },
    {path:"**", component:NotFound},]
   

    
