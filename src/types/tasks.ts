export interface NavClassType {
  activeToggle: (tab: string) => void;
}

export interface AddTaskData {
  title?: string;
  subTitle?: string;
  description?: string;
}

export interface TabClassProp {
  activeTab: string;
}

export interface EmptyTaskClassProp {
  title: string;
}

export interface CreateTagProp {
  tagCallback: (val: boolean) => void;
  tagModal: boolean;
  setTagModal: (value: boolean) => void;
}

export interface AllTaskType {
  id: number;
  title: string;
  collection: string;
  description: string;
}

export interface TaskSliceType {
  taskFilter: boolean;
  validation: boolean;
  tasks: Task[];
  addModal: boolean;
  activeTab: string;
  taskStatus:string;
  taskImportance:string;
}

export interface AssignedUser {
  path?: string;     
  label?: string;   
  tooltip: string;
  color?: string;
}

export interface Task {
  id: number;
  taskName?: string;
  taskDetails?: string;
  dueDate?: string;
  assignTo?: AssignedUser[];
  status?: string;
  importance?:string;
}

export type AssignTaskGroupType = {
  data: Task;
};
