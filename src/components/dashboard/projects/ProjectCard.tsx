import { ProjectCardList } from "@/data/dashboard/Projects";
import SvgIcon from "@/utils/SvgIcon";
import React from "react";
import CountUp from "react-countup";
import { Card, CardBody } from "reactstrap";

const ProjectCard = () => {
  return (
    <>
      {ProjectCardList.map((item, index) => (
        <div key={index} className={`col-md-4 ${index === 2 ? "col-12" : "col-sm-6"}`}>
          <Card className="widget-hover">
            <CardBody>
              <div className="common-space">
                <div>
                  <span className="c-o-light f-w-500">{item.title}</span>
                  <h4 className="counter">
                    <CountUp end={item.count} />
                  </h4>
                  <span className={`${item.trendColor} f-12 f-w-500`}>
                    <i className={`icon-arrow-${item.trendType === "up" ? "up" : "down"}`}></i>
                    <span>{item.trend}</span>
                  </span>
                </div>
                <div className={`project-state ${item.bgClass}`}>
                  <SvgIcon iconId={item.iconHref} className={item.iconClass} />
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      ))}
    </>
  );
};

export default ProjectCard;
