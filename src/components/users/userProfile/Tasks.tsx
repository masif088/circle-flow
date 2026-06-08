import { ImagePath } from "@/constants";
import { UserProfileTypeProps } from "@/types/users";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Col, Progress } from "reactstrap";

const Tasks: React.FC<UserProfileTypeProps> = ({ item }) => {
  const [CardColor, setCardColor] = useState("");
  useEffect(() => {
    if (item.label == "Pending") {
      setCardColor("primary");
    } else if (item.label == "Completed") {
      setCardColor("success");
    } else {
      setCardColor("warning");
    }
  }, [item]);

  return (
    <Col xxl="4" md="6" className="box-col-6">
      <div className="progress-project-box">
        <div className={`list-box title-line-${CardColor}`}>
          <div className="header-top">
            <span className={`badge badge-light-${CardColor}`}>{item.label}</span>
            <p className="mb-0 c-o-light">
              <SvgIcon iconId="vector-calendar" className="me-2" />
              {item.date}
            </p>
          </div>
          <div className="project-body">
            <div className="common-f-start">
              <Image
                className="img-fluid"
                src={`${ImagePath}/${item.imagePath}`}
                alt="dashboard"
                width={100}
                height={100}
                unoptimized
              />
              <div>
                <h6>{item.title}</h6>
                <span>{item.description}</span>
              </div>
            </div>
            <div className="common-space">
              <p className="mb-0 c-o-light">Tasks</p>
              <span>{item.progressValue}%</span>
            </div>
            <div className="progress">
              <Progress color={CardColor} bar value={item.progressValue}></Progress>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default Tasks;
