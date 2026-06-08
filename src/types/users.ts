export interface UserProfileType {
  label: string;
  date: string;
  imagePath: string;
  title: string;
  description: string;
  progressValue: number;
}

export interface UserProfileTypeProps {
  item: UserProfileType;
}

export interface UserListType {
  id: string | number;
  name: string;
  email: string;
  role: string;
  creationDate: string;
  status: "Active" | "Pending" | string;
}

export interface RolesPermissionType {
  id: number;
  roleName: string;
  creationDate: string;
  lastUpdatedDate: string;
  status: "Active" | "Pending" | string;
}

export interface RolesPermissionProps {
  isOpen: boolean;
  toggle: () => void;
}
