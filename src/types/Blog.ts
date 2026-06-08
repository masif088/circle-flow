export interface BlogBox {
  id: number;
  icon: string;
  text: string;
}

export interface BlogList {
  id: number;
  src: string;
  date: string;
  hits: string;
  text:string
  description:string
}

export interface BlogGrid {
  id: number;
  image: string;
  text:string
}
export interface BlogSingleItems {
  id: number;
  path: string;
  name: string;
  role: string;
  description:string
}

export interface TypeaheadItem {
  name: string;
}

export interface EditRadios {
  id?: number;
  text: string;
  check?: string;
}