import { TasksList } from "@/data/Task";
import { TaskSliceType } from "@/types/tasks";
import { createSlice } from "@reduxjs/toolkit";

const initialState: TaskSliceType = {
  taskFilter: false,
  validation: false,
  tasks: TasksList,
  addModal: false,
  activeTab: "1",
  taskStatus: "",
  taskImportance: "",
};

const TaskSlice = createSlice({
  name: "TaskSlice",
  initialState,
  reducers: {
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    setTaskStatus: (state, action) => {
      state.taskStatus = action.payload;
    },
    setTaskImportance: (state, action) => {
      state.taskImportance = action.payload;
    },
    setTaskFilter: (state) => {
      state.taskFilter = !state.taskFilter;
    },
    setValidation: (state, action) => {
      state.validation = action.payload;
    },
    setAddModal: (state) => {
      state.addModal = !state.addModal;
    },
    addNewTask: (state, action) => {
      const taskTemp = {
        id: state.tasks.length + 1,
        taskName: action.payload.title,
        taskDetails: "task",
        dueDate: "22 Jan,2024",
        status: "In Progress",
        importance: "Medium",
      };
      state.tasks = [...state.tasks, taskTemp];
    },
  },
});

export const { setActiveTab, setAddModal, setValidation, setTaskStatus, setTaskImportance, setTaskFilter, addNewTask } =
  TaskSlice.actions;

export default TaskSlice.reducer;
