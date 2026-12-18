import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Header } from './header/header';
import { Contact } from './contact/contact';
import { Footer } from './footer/footer';
import { Component } from '@angular/core';


export const routes: Routes = [
        { path:"",component:Home},
        { path:"contact",component:Contact},
        { path:"header",component:Header},
        { path:"footer",component:Footer},
        
];
