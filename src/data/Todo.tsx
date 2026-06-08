import { AllTask, Completed, InProcess, Pending, TrashBin } from "@/constants";
import { TodoDataType } from "@/types/todo";
import { Activity, Cast, CheckCircle, FilePlus, Trash } from "react-feather";

export const SideBartList = [
  { color: "primary", icon: <FilePlus className="txt-primary" />, title: AllTask, badge: true },
  { color: "success", icon: <CheckCircle className="txt-success" />, title: Completed, badge: true },
  { color: "danger", icon: <Cast className="txt-danger" />, title: Pending, badge: true },
  { color: "info", icon: <Activity className="txt-info" />, title: InProcess, badge: true },
  { color: "danger", icon: <Trash className="txt-danger" />, title: TrashBin },
];

export const TodoList: TodoDataType[] = [
  {
    id: 0,
    status: "pending",
    title: "Update all admin themes",
    date: "01/09/2025",
  },
  {
    id: 1,
    status: "pending",
    title:
      "Prepare a summary presentation for the stakeholders and finish the in-depth analysis for the quarterly financial report.",
    date: "22/01/2025",
  },
  {
    id: 2,
    status: "completed",
    title: "Review project documentation",
    date: "02/08/2025",
  },
  {
    id: 3,
    status: "pending",
    title: "Plan out and complete the weekend's events, including any planned excursions, get-togethers, and downtime.",
    date: "10/09/2025",
  },
];
