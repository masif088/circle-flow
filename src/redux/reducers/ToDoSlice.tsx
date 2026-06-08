import { TodoList } from "@/data/Todo";
import { ToDoSliceProp } from "@/types/todo";
import { createSlice } from "@reduxjs/toolkit";

const initialState: ToDoSliceProp = {
  showSideBar: false,
  todoList: [...TodoList],
  task: "",
  visible: false,
  allTaskCompleted: false,
};

const ToDoSlice = createSlice({
  name: "ToDoSlice",
  initialState,
  reducers: {
    setVisible: (state, action) => {
      state.visible = action.payload;
    },
    setShowSideBar: (state) => {
      state.showSideBar = !state.showSideBar;
    },
    setTodoList: (state, action) => {
      state.todoList = action.payload;
    },
    setTask: (state, action) => {
      state.task = action.payload;
    },
    setAllTaskCompleted: (state, action) => {
      state.allTaskCompleted = action.payload;
      if (state.allTaskCompleted) {
        const temp = state.todoList.map((data) =>
          data.status === "pending" ? { ...data, status: "completed" } : data
        );
        state.todoList = temp;
      } else {
        const temp = state.todoList?.map((data) =>
          data.status === "completed" ? { ...data, status: "pending" } : data
        );
        state.todoList = temp;
      }
    },
    addNewTodo: (state, action) => {
      const temp = {
        id: state.todoList.length + 1,
        title: action.payload,
        status: "pending",
        date: new Date().toLocaleDateString("en-GB"),
      };
      state.todoList = [temp, ...state.todoList];
    },
    removeItems: (state, action) => {
      state.todoList = state.todoList?.filter((data) => data.id !== action.payload.id);
    },
    updateTodo: (state, action) => {
      const { id, status } = action.payload;
      const temp = state.todoList.map((item) => {
        if (item.id === id) {
          if (status === "pending") {
            return { ...item, status };
          } else if (status === "completed") {
            return { ...item, status };
          }
        }
        return item;
      });
      state.todoList = temp;
    },
  },
});

export const {
  setShowSideBar,
  setTodoList,
  setTask,
  addNewTodo,
  removeItems,
  updateTodo,
  setVisible,
  setAllTaskCompleted,
} = ToDoSlice.actions;

export default ToDoSlice.reducer;
