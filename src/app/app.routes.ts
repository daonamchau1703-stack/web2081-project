import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './pages/about/about';
import { Stories } from './pages/stories/stories';
import { Contact } from './pages/contact/contact';
import { Products } from './pages/products/products';
import { Register } from './pages/register/register';
import {AddStory} from "./pages/add-story/add-story";


export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'add-story',
    component: AddStory,
  },
  {
    path: 'about',
    component: About,
  },
  {
    path: 'contact',
    component: Contact,
  },
  {
    path: 'stories',
    component: Stories,
  },
  {
    path: 'products',
    component: Products,
  },
  {
    path: 'register',
    component: Register,
  },
];
