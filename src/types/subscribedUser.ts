import { TableColumn } from "react-data-table-component";

export type SubscribedUser = {
  id:number
  emailID: string;
  subscriptionDate: string;
  status: "Subscribe" | "Unsubscribe";
};

export interface SubscribedUserType {
  name?: string;
}

export interface SubscribedUserTableDataColumnType {
  id:number
  emailID: string;
  subscriptionDate: string;
  status: string;
}

export interface CopyTableDataProps<T> {
  data: T[];
  columns: TableColumn<T>[];
}

export interface ExportCSVProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  filename?: string;
}

export interface ExportExcelProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  filename?: string;
}

export interface ExportPDFProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  filename?: string;
}

export interface PrintTableProps<T> {
  data: T[];
  name?:string;
  columns: TableColumn<T>[];
}