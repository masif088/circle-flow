export interface TodoPropsType {
  todoData: TodoDataType[];
  setTodoData: React.Dispatch<React.SetStateAction<TodoDataType[]>>;
}

export interface TodoDataType {
  id: number;
  title: string;
  date: string;
  status: string;
}

export interface ToDoProp {
  id: number;
  title: string;
  status?: string;
  date: string;
}

export interface ToDoSliceProp {
  showSideBar: boolean;
  todoList: ToDoProp[] | [];
  task: string;
  visible?: boolean;
  completeTask?: [];
  allTaskCompleted?: boolean;
}
