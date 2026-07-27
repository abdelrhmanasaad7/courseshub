import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CourseModel } from '../model/course';

@Injectable({
    providedIn :'root',
})
export class Courses {

   private apiUrl='http://localhost:4000/courses'

   constructor(private http :HttpClient
   ){}

   getcourses(includeDeleted = false){
    let params = new HttpParams();
    if (includeDeleted) {
      params = params.set('includeDeleted', 'true');
    }
    return this.http.get<CourseModel[]>(this.apiUrl, { params });
   }

   getcoursebyID(id:string){
    return this.http.get<CourseModel>(`${this.apiUrl}/${id}`);
   }

   addcourse(courseData: any){
    return this.http.post<CourseModel>(this.apiUrl, courseData);
   }

   updatecourse(id: string, courseData: any){
    return this.http.put<CourseModel>(`${this.apiUrl}/${id}`, courseData);
   }

   deletecourse(id: string){
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
   }
}
