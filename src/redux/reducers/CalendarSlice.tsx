import { Events } from "@/data/Calendar";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface eventType {
  id: string;
  title: string;
  icon?: string;
  svgIcon?: string;
}

export interface CalendarSliceType {
  event: eventType[];
}

const initialState: CalendarSliceType = {
  event: Events,
};

const CalendarSlice = createSlice({
  name: "CalendarSlice",
  initialState,
  reducers: {
    addNewEvent: (state, action: PayloadAction<{ title: string }>) => {
      const taskTemp: eventType = {
        id: `${state.event.length + 1}`,
        title: action.payload.title,
        icon: "fa fa-event",
        svgIcon: "lunch-break"
      };
      state.event = [...state.event, taskTemp];
    },
  },
});

export const { addNewEvent } = CalendarSlice.actions;
export default CalendarSlice.reducer;
