import { ImagePath } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Image from "next/image";
import CountUp from "react-countup";
import { ArrowDownRight, ArrowUpRight } from "react-feather";
import { Badge, Card, CardBody, Col } from "reactstrap";

const YourBalance = () => {
  return (
    <Col xxl="12" sm="6" className="box-col-6">
      <Card className="balance-box">
        <CardBody>
          <div className="balance-profile">
            <div className="balance-img">
              <Image src={`${ImagePath}/dashboard-4/user.png`} alt="user vector" width={65} height={65} unoptimized />
              <a className="edit-icon" href="user_profile">
                <SvgIcon iconId="pencil" />
              </a>
            </div>
            <span className="f-light d-block">Your Balance</span>
            <h5 className="mt-1">
              $
              <span className="counter">
                <CountUp end={76898790} />
              </span>
            </h5>
            <ul>
              <li>
                <div className="balance-item danger">
                  <div className="balance-icon-wrap">
                    <div className="balance-icon">
                      <ArrowDownRight />
                    </div>
                  </div>
                  <div>
                    <span className="f-12 f-light">Investment </span>
                    <h5>78.8K</h5>
                    <Badge color="light-danger" className="rounded-pill badge-light-danger">
                      -11.67%
                    </Badge>
                  </div>
                </div>
              </li>
              <li>
                <div className="balance-item success">
                  <div className="balance-icon-wrap">
                    <div className="balance-icon">
                      <ArrowUpRight />
                    </div>
                  </div>
                  <div>
                    <span className="f-12 f-light">Returns</span>
                    <h5>19.7K</h5>
                    <Badge color="light-success" className="rounded-pill badge-light-success">
                      +10.67%
                    </Badge>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default YourBalance;
