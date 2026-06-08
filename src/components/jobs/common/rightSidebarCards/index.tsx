import { Href, ImagePath } from "@/constants";
import { RightSidebarCardsData } from "@/data/Jobs";
import { RightSidebarProps } from "@/types/jobs";
import Image from "next/image";
import { Rating } from "react-simple-star-rating";
import { Fragment } from "react/jsx-runtime";
import { Badge, Card, CardBody, Col } from "reactstrap";
import PaginationCard from "./PaginationCard";

const RightSidebarCards: React.FC<RightSidebarProps> = ({
  startLimit,
  endLimit,
  colClass,
  xl,
  pagination,
  ribbonColor,
}) => {
  return (
    <Fragment>
      {RightSidebarCardsData.slice(startLimit, endLimit).map((item, i) => (
        <Col xl={xl ? xl : ""} className={colClass} key={i}>
          <Card className={item.ribbon ? "ribbon-vertical-left-wrapper" : ""}>
            {item.ribbon && (
              <div className={`ribbon ribbon-bookmark ribbon-vertical-left ribbon-${ribbonColor}`}>
                <i className="icofont icofont-love"></i>
              </div>
            )}
            <div className="job-search">
              <CardBody>
                <div className="d-flex">
                  <Image
                    className="img-40 img-fluid m-r-20"
                    src={`${ImagePath}/job-search/${item.logo}`}
                    alt={item.logo}
                    width={100}
                    height={100}
                    unoptimized
                  />
                  <div className="flex-grow-1">
                    <h6>
                      <a href={Href}>{item.job_name}</a>
                      {item.badgeValue ? (
                        <Badge color="primary" className="pull-right">
                          {item.type}
                        </Badge>
                      ) : (
                        <span className="pull-right">{item.type}</span>
                      )}
                    </h6>
                    <p className="mt-0">
                      {item.job_area} <span>{item.job_city}</span>
                      <span>
                        <Rating className="ms-1" fillColor={"#FFAE1A"} initialValue={Math.random() * 5} size={16} />
                      </span>
                    </p>
                  </div>
                </div>
                <p>{item.job_description}</p>
              </CardBody>
            </div>
          </Card>
        </Col>
      ))}
      {!pagination && <PaginationCard />}
    </Fragment>
  );
};
export default RightSidebarCards;
