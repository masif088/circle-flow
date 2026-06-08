import { Href, ImagePath } from "@/constants";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "./CommonDropdown";

const ActivityLog = () => {
  return (
    <Col xl="5" md="6" className="ord-xl-4 ord-md-5 box-ord-4">
      <Card className="activity-log notification main-timeline">
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Activity Log </h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0 dark-timeline basic-timeline">
          <ul>
            <li className="d-flex">
              <div className="timeline-dot-primary"></div>
              <div className="w-100 ms-3">
                <div className="d-flex justify-content-between align-items-center">
                  <p className="mb-0 f-16 f-w-500">
                    Brooklyn Simmons
                    <span className="f-w-400">
                      (Commented:<a href={Href}>&nbsp;NFT App</a>)
                    </span>
                  </p>
                  <span className="c-light">7:00 AM </span>
                </div>
                <p className="mb-0 f-light pb-1">This smithe design looks great...</p>
                <p className="date-content p-0">22 Feb 2024</p>
              </div>
            </li>
            <li className="d-flex">
              <div className="timeline-dot-secondary"></div>
              <div className="w-100 ms-3">
                <div className="d-flex justify-content-between align-items-center">
                  <p className="mb-0 f-16 f-w-500">
                    Leslie Alexander
                    <span className="f-w-400">
                      (Shared images:<a href={Href}>&nbsp; Barkha</a>)
                    </span>
                  </p>
                  <span className="c-light">5:12 AM </span>
                </div>
                <p className="mb-0 f-light pb-1">Food Delivery App figma &amp; Ai...</p>
                <ul className="common-flex pb-1">
                  <li>
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/dashboard/bg-1.png`}
                      alt="background"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </li>
                  <li>
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/dashboard/bg-2.png`}
                      alt="background"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </li>
                  <li>
                    <Image
                      className="img-fluid"
                      src={`${ImagePath}/dashboard/bg-3.png`}
                      alt="background"
                      width={100}
                      height={100}
                      unoptimized
                    />
                  </li>
                </ul>
                <p className="date-content p-0">15 Feb 2024</p>
              </div>
            </li>
            <li className="d-flex">
              <div className="timeline-dot-success"></div>
              <div className="w-100 ms-3">
                <div className="d-flex justify-content-between align-items-center">
                  <p className="mb-0 f-16 f-w-500">
                    Kristin Watson
                    <span className="f-w-400">
                      (Add new screen: <a href={Href}>&nbsp;Cuba Admin</a>)
                    </span>
                  </p>
                  <span className="c-light">7:00 AM </span>
                </div>
                <p className="mb-0 f-light pb-1">Make sure your AI file is cloud storage...</p>
                <p className="date-content p-0">10 Jan 2024</p>
              </div>
            </li>
          </ul>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ActivityLog;
