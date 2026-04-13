import { Routes } from '@angular/router';
import { Index } from './components/index';
import { About } from './components/about/about';
import { Services } from './components/services/services';
import { Plans } from './components/plans/plans';
import { Blog } from './components/blog/blog';
import { Guides } from './components/guides/guides';
import { Errorpage } from './components/errorpage/errorpage';

export const routes: Routes = [
    {
        path: '',
        component: Index
    },
    {
        path: 'about',
        component:About
    },
     {
        path: 'services',
        component:Services
    },
     {
        path: 'plans',
        component:Plans
    },
    {
        path: 'blog',
        component:Blog
    },
    {
        path: 'guides',
        component:Guides
    },
    {
        path: '**',
        component:Errorpage
    }
];
