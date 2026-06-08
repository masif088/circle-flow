import { ImagePath } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import { Button, Card, CardBody, Col, Input, Label } from "reactstrap";
import CommonProjectHeader from "../common/CommonProjectHeader";

const Comments = () => {
  return (
    <Col xl="4" md="6" className="order-xxl-0 order-sm-4 col-md-6 box-col-6 box-ord-4 xl-50">
      <Card>
        <CommonProjectHeader title="Comments" subTitle="Total 120 Comments" view="/course_details" />
        <CardBody className="pt-0">
          <ul className="user-comment-wrapper">
            <li className="common-align gap-2 align-items-start">
              <div className="flex-shrink-0">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/dashboard/user/13.jpg`}
                  alt="user"
                  width={40}
                  height={110}
                  unoptimized
                />
              </div>
              <div className="flex-grow-1">
                <div className="common-space pb-1">
                  <h6>Caleb Rivera</h6>
                  <Button color="transparent" className="c-o-light">
                    <SvgIcon className="me-2" iconId="stroke-arrow" />
                    Reply
                  </Button>
                </div>
                <span className="c-o-light">
                  I am getting message from customers that when they place order always get error message
                </span>
              </div>
            </li>
            <li className="common-align gap-2 align-items-start">
              <div className="flex-shrink-0">
                <Image
                  className="img-fluid"
                  src={`${ImagePath}/dashboard/user/12.jpg`}
                  alt="user"
                  width={40}
                  height={110}
                  unoptimized
                />
              </div>
              <div className="flex-grow-1">
                <h6>Mili Pais</h6>
                <span className="c-o-light">
                  Please be sure to check your spam mailbox to see if your email filters have identified the email{" "}
                </span>
              </div>
            </li>
          </ul>
          <div className="cmt-box">
            <Label htmlFor="exampleFormControlTextarea1">Post A Comment</Label>
            <div className="common-f-start gap-1">
              <Input type="textarea" id="exampleFormControlTextarea1" rows={2} placeholder="Comment Here.."></Input>
              <i className="fa fa-paper-plane"></i>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default Comments;
