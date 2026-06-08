import { ImagePath } from "@/constants";
import { UsersList } from "@/data/dashboard/Social";
import Image from "next/image";
import CountUp from "react-countup";
import { Badge, Card, CardBody, CardHeader, Col } from "reactstrap";

const FacebookCampaign = () => {
  return (
    <Col xxl="3" xl="4" md="7" className="od-xl-3 box-col-4">
      <Card className="follower-wrap">
        <CardHeader className="card-no-border pb-2">
          <h5 className="mb-1">Facebook Campaign</h5>
          <Badge color="light-success" className="d-inline-block badge-light-success txt-success rounded-pill">
            Active
          </Badge>
        </CardHeader>
        <CardBody className="pt-0 papernote-wrap">
          <span className="c-o-light">
            Here&apos;s a brief overview of the data typically associated with a Facebook campaign.
          </span>
          <ul className="campaign-list">
            <li>
              <div className="campaign-box">
                <h5 className="mb-1 counter">
                  <CountUp end={1897} />
                </h5>
                <span className="f-light">Followers today</span>
              </div>
            </li>
            <li>
              <div className="campaign-box">
                <h5 className="mb-1 counter">
                  <CountUp end={50000} />
                </h5>
                <span className="f-light">Followers goals</span>
              </div>
            </li>
          </ul>
          <div className="customers">
            <ul>
              {UsersList.map((img, index) => (
                <li key={index} className="d-inline-block">
                  <Image
                    className="img-40 rounded-circle"
                    src={`${ImagePath}/dashboard/user/${img}`}
                    alt={`user-${index + 1}`}
                    width={40}
                    height={40}
                    unoptimized
                  />
                </li>
              ))}
              <li className="d-inline-block">
                <div className="light-card">
                  <span className="f-w-500">+5</span>
                </div>
              </li>
            </ul>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default FacebookCampaign;
