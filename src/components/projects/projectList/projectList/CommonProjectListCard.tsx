import { ImagePath } from "@/constants";
import { CommonProjectInterFace } from "@/types/projects";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Col, Progress, UncontrolledTooltip } from "reactstrap";

const CommonProjectListCard: React.FC<CommonProjectInterFace> = ({ item }) => {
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
    <Col xxl="3" md="6" className="col-ed-4 box-col-6">
      <div className="progress-project-box">
        <div className={`list-box title-line-${CardColor}`}>
          <div className="header-top">
            <span className={`badge badge-light-${CardColor}`}>{item.label}</span>
            <p className="mb-0 c-o-light">
              <SvgIcon iconId="vector-calendar" />
              {item.date}
            </p>
          </div>
          <div className="project-body">
            <div className="common-f-start gap-3">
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
            <div className="project-bottom common-space">
              <ul className="common-f-start">
                {item.images.map((img, imgItemIndex) =>
                  img.path ? (
                    <li key={imgItemIndex}>
                      <Image
                        className="rounded-circle"
                        src={`${ImagePath}/${img.path}`}
                        alt="user"
                        id={`CommonProjectListCard-${imgItemIndex}`}
                        width={100}
                        height={100}
                        unoptimized
                      />
                      <UncontrolledTooltip target={`CommonProjectListCard-${imgItemIndex}`}>
                        {img.tooltip}
                      </UncontrolledTooltip>
                    </li>
                  ) : (
                    <li key={imgItemIndex}>
                      <div
                        className={`common-circle bg-lighter-${img.color}`}
                        id={`CommonProjectListCard-${imgItemIndex}`}
                      >
                        {img.label}
                      </div>
                      <UncontrolledTooltip target={`CommonProjectListCard-${imgItemIndex}`}>
                        {img.tooltip}
                      </UncontrolledTooltip>
                    </li>
                  )
                )}
              </ul>
              <p className="mb-0">
                Budget <span>{item.budget}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Col>
  );
};

export default CommonProjectListCard;
