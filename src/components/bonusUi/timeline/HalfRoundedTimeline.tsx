import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, TimelineList } from "@/data/bonusUi/Timeline";
import { Badge, Col } from "reactstrap";

const HalfRoundedTimeline = () => {
  return (
    <Col sm="12" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.HalfRoundedTimeline} bodyClass="rounded-timeline">
        <div className="timeline">
          {TimelineList.map((event, index) => (
            <div key={index} className={`container ${event.position}`}>
              <div className="date">{event.date}</div>
              <i className={`icon ${event.icon}`}></i>
              <div className="content">
                <div className="timeline-wrapper">
                  <Badge color={event.badgeClass} className={`${event.badgeClass}`}>
                    {event.badge}
                  </Badge>
                </div>
                <h4 className="mb-2">{event.title}</h4>
                <p className="mb-0 f-light">{event.description}</p>
                {event.audioSrc && (
                  <audio controls>
                    <source src={event.audioSrc} type="audio/ogg" />
                  </audio>
                )}
              </div>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default HalfRoundedTimeline;
