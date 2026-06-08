import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { Draggable } from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import { useEffect } from "react";
import { Col } from "reactstrap";
import { calenderEventClick } from "./CalenderFunction";

const DragCalendar = () => {
  useEffect(() => {
    const draggableEl = document.getElementById("external-events") as HTMLElement;
    new Draggable(draggableEl, {
      itemSelector: ".fc-event",
      eventData: (eventEl) => {
        const title = eventEl.getAttribute("title");
        const id = eventEl.getAttribute("id");
        return {
          title: title,
          id: id,
        };
      },
    });
  }, []);

  return (
    <Col xxl="9" className="box-col-12">
      <div className="calendar-default">
        <FullCalendar
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
          }}
          rerenderDelay={10}
          eventDurationEditable={false}
          editable={true}
          droppable={true}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          eventClick={calenderEventClick}
        />
      </div>
    </Col>
  );
};

export default DragCalendar;
