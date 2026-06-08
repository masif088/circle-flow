import { ImagePath } from "@/constants";
import { CommonStatusProps } from "@/types/projects";
import Image from "next/image";
import { Badge, Card, CardBody, Col, Progress, UncontrolledTooltip } from "reactstrap";
import CommonStatusHeader from "../common/CommonStatusHeader";
import Footer from "./Footer";

const CommonStatus: React.FC<CommonStatusProps> = ({ data, headerTitle, headerColor, headerNumber }) => {
  return (
    <Col xl="4" md="6" className="box-col-6">
      <Card className="progress-project">
        <CommonStatusHeader title={headerTitle} color={headerColor} number={headerNumber} />
        <CardBody>
          {data.map((data, index) => (
            <div key={index} className="progress-project-box">
              <div className={`list-box title-line-${data.badgeColor}`}>
                <div className="header-top">
                  {data.add ? (
                    <>
                      <Badge color={`light-${data.badgeColor}`} className={`badge-light-${data.badgeColor}`}>
                        {data.badgeTitle}
                      </Badge>
                      <div className="common-box">
                        <i className={`fa fa-plus txt-${data.badgeColor}`}></i>
                      </div>
                    </>
                  ) : (
                    <>
                      <ul className="common-f-start">
                        {data.images &&
                          data.images.map((img, imgItemIndex) =>
                            img.path ? (
                              <li key={imgItemIndex}>
                                <Image
                                  className="rounded-circle"
                                  src={`${ImagePath}/${img.path}`}
                                  alt="user"
                                  id={`img-${imgItemIndex}`}
                                  width={100}
                                  height={100}
                                  unoptimized
                                />
                                <UncontrolledTooltip target={`img-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                              </li>
                            ) : (
                              <li key={imgItemIndex}>
                                <div className={`common-circle bg-lighter-${img.color}`} id={`img-${imgItemIndex}`}>
                                  {img.label}
                                </div>
                                <UncontrolledTooltip target={`img-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                              </li>
                            )
                          )}
                      </ul>
                      <Badge color={`badge-light-${data.badgeColor}`} className={`badge-light-${data.badgeColor}`}>
                        {data.badgeTitle}
                      </Badge>
                    </>
                  )}
                </div>
                <div className="project-body">
                  {data.add && (
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/${data.mainImage}`}
                      alt="phone"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  )}
                  <h6 className="mb-2">{data.title}</h6>
                  <span>{data.description}</span>
                  <div className="progress">
                    <Progress color={data.progressColor} bar value={data.progress}></Progress>
                  </div>
                  {data.add && (
                    <ul className="common-f-start">
                      {data.images &&
                        data.images.map((img, imgItemIndex) =>
                          img.path ? (
                            <li key={imgItemIndex}>
                              <Image
                                className="rounded-circle"
                                src={`${ImagePath}/${img.path}`}
                                alt="user"
                                id={`img-${imgItemIndex}`}
                                width={100}
                                height={100}
                                unoptimized
                              />
                              <UncontrolledTooltip target={`img-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                            </li>
                          ) : (
                            <li key={imgItemIndex}>
                              <div className={`common-circle bg-lighter-${img.color}`} id={`label-${imgItemIndex}`}>
                                {img.label}
                              </div>
                              <UncontrolledTooltip target={`label-${imgItemIndex}`}>{img.tooltip}</UncontrolledTooltip>
                            </li>
                          )
                        )}
                    </ul>
                  )}
                  <Footer data={data} index={index} />
                </div>
              </div>
            </div>
          ))}
        </CardBody>
      </Card>
    </Col>
  );
};
export default CommonStatus;
