import { CalendarFilter, DraggableEventsTitle, Href, RemoveAfterDrop } from "@/constants";
import { useAppSelector } from "@/redux/hooks";
import { useState } from "react";
import { Button, Col, Input, Label } from "reactstrap";
import CreateEventModal from "./CreateEventModal";
import SvgIcon from "@/utils/SvgIcon";

const CalendarEvents = () => {
  const [openCalender, setOpenCalender] = useState(false);
  const { event } = useAppSelector((state) => state.calendar);

  return (
    <Col xxl="3" className="box-col-12">
      <div className="md-sidebar mb-3">
        <Button tag="a" color="primary" className="md-sidebar-toggle" href={Href} onClick={() => setOpenCalender(!openCalender)}>
          {CalendarFilter}
        </Button>
        <div className={`md-sidebar-aside job-left-aside custom-scrollbar ${openCalender ? "open" : ""}`}>
          <div id="external-events">
            <CreateEventModal />
            <h6>{DraggableEventsTitle}</h6>
            <div className="external-events-list">
              {event.map((event) => (
                <div className={`fc-event fc-h-event fc-daygrid-event fc-daygrid-block-event`} title={event.title} key={event.id} id={event.id}>
                  <div className="fc-event-main">
                    {event.icon && <i className={`me-2 ${event.icon}`} />}

                    {event.svgIcon && <SvgIcon iconId={event.svgIcon} />}
                    {event.title}
                  </div>
                </div>
              ))}
            </div>
            <p>
              <Input className="checkbox_animated" id="drop-remove" type="checkbox" />
              <Label for="drop-remove" className="m-0">
                {RemoveAfterDrop}
              </Label>
            </p>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default CalendarEvents;
