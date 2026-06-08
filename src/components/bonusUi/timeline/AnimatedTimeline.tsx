import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, TimelineData } from "@/data/bonusUi/Timeline";
import { Col } from "reactstrap";
import { useEffect, useRef, useState } from "react";

const AnimatedTimeline = () => {
  const [yearsStatus, setYearsStatus] = useState<Record<string, string>>({});
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const timelineElements = timelineRef.current.querySelectorAll(".each-year");
      const scrollPosition = window.scrollY + window.innerHeight * 0.5;

      const newYearsStatus: Record<string, string> = {};
      let foundCurrent = false;

      timelineElements.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const elementTop = rect.top + window.scrollY;
        const elementBottom = elementTop + rect.height;
        const year = element.querySelector(".title")?.textContent || "";

        if (scrollPosition >= elementTop && scrollPosition <= elementBottom && !foundCurrent) {
          newYearsStatus[year] = "current";
          foundCurrent = true;
        } else if (foundCurrent) {
          newYearsStatus[year] = "non-focus";
        } else {
          newYearsStatus[year] = "normal";
        }
      });

      setYearsStatus(newYearsStatus);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Col sm="12" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.AnimatedTimeline} bodyClass="overflow-hidden">
        <div className="animated-timeline" ref={timelineRef}>
          {TimelineData.map((yearData) => (
            <div key={yearData.year} className="timeline-block">
              <div className="each-year">
                <div className="title">{yearData.year}</div>
                {yearData.events.map((event, eventIndex) => (
                  <div key={eventIndex} className={`timeline-event ${yearsStatus[yearData.year] === "non-focus" ? "non-focus" : ""}`}>
                    <div className="timeline-desc">
                      <h6 className="pb-1">{event.title}</h6>
                      <span>{event.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};

export default AnimatedTimeline;
