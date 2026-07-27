export interface CourseModel{
  _id?: string;
  title: string;
  price: number;
  instructor: string;
  category: string;
  lessoncount: number;
  studentcount: number;
  rating: number;
  picture?: string;
}