export interface TicketList {
  id: number;
  title: string;
  count: number;
  color: string;
}

export interface CustomImageProps {
  src: string;
  name: string;
}

export interface CustomProgressProp {
  value: number;
  color: string;
}

export interface TicketTableItems {
  id: number;
  image: string;
  position: string;
  salary: string;
  office: string;
  skillColor: string;
  skillValue: number;
  extension: number;
  name: string;
  email: string;
}