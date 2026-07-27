import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { CoursesDetails } from './pages/courses-details/courses-details';
import { Register } from './pages/register/register';
import { Profile } from './pages/profile/profile';
import { CoursesList } from './pages/courses-list/courses-list';
import { Navbar } from './component/navbar/navbar';
import { Footer } from './component/footer/footer';

export const routes: Routes = [{

    path:'',
    component:Home,
    pathMatch:'full'

},
{
    path:"navbar",
    component:Navbar
},
{
    path:"footer",
    component:Footer
},
{
    path:"login",
    component:Login
},
{
    path:"admin-dashboard",
    component:AdminDashboard
},
{
    path:"courses-details",
    component:CoursesDetails
},
{
    path:"register",
    component:Register
},
{
    path:"profile",
    component:Profile
},
{
    path:"courses",
    component:CoursesList
},
{
    path:"courses/:id",
    component:CoursesDetails
}


];
