export interface Items {
  id: number;
  text: string;
  value: number;
}

export interface StarItems {
  id: number;
  class: string;
}

export interface Categories {
  id: number;
  title: string;
  child: Items[];
}

export interface UpcomingCourse {
  id: number;
  title: string;
  anchorText: string;
  value: number;
  month: string;
  star: StarItems[];
}

export interface CoursesList {
  id: number;
  image: string;
  date: string;
  month: string;
  title: string;
  by: string;
  hits: string;
  paragraph: string;
}

export interface CoursesGrid {
  id: number;
  path: string;
  date: string;
  title: string;
  content: string;
}

export interface CheckboxItem {
  id: number;
  type: string;
  text: string;
  name?: string;
  check?: string;
}

export interface CourseCheckbox {
  id: number;
  title: string;
  child: CheckboxItem[];
}
