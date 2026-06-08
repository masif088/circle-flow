import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BasicTimeLineData, CardHeaderData } from "@/data/bonusUi/Timeline";
import { Col } from "reactstrap";

const BasicTimeline = () => {
  return (
    <Col xl="6" className="box-col-6 notification main-timeline">
      <CommonCardWrapper heading={CardHeaderData.BasicTimeline} bodyClass="dark-timeline basic-timeline">
        <ul className="simple-list">
          {BasicTimeLineData &&
            BasicTimeLineData.map((item, index) => (
              <li className="d-flex" key={index}>
                <div className={`timeline-dot-${item.class}`} />
                <div className="w-100 ms-3">
                  <p className="d-flex justify-content-between mb-2">
                    <span className="date-content light-background">{item.date}</span>
                    <span>{item.time}</span>
                  </p>
                  <h6 className="mb-0">
                    {item.title}
                    <span className="dot-notification" />
                  </h6>
                  <p className="f-light">{item.text}</p>
                </div>
              </li>
            ))}
        </ul>
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicTimeline;
