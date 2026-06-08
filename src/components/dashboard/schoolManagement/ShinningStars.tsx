import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import { StudentLeaderList } from "@/data/dashboard/SchoolManagement";
import Image from "next/image";
import { ImagePath } from "@/constants";
import { Card, CardHeader, CardBody, Col } from "reactstrap";

const ShinningStars = () => {
  return (
    <Col xl="12" className="d-xl-block d-none">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Shinning Stars</h5>
            <CommonDropdown />
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="student-leader-wrapper">
            {StudentLeaderList.map((leader) => (
              <div key={leader.rank} className={`student-leader-content ${leader.rank <= 3 ? "light-card" : ""}`}>
                <div className="d-flex align-items-center gap-2">
                  {leader.rankImg ? (
                    <Image
                      src={`${ImagePath}/${leader.rankImg}`}
                      alt={`rank-${leader.rank}`}
                      width={100}
                      height={100}
                      unoptimized
                    />
                  ) : (
                    <h5>
                      {leader.rank}
                      <sup>th</sup>
                    </h5>
                  )}
                  <Image
                    className="leader-img"
                    src={`${ImagePath}/${leader.userImg}`}
                    alt={leader.name}
                    width={100}
                    height={100}
                    unoptimized
                  />
                  <div className="leader-content-height">
                    <h6>
                      {leader.name}
                      <span className="c-o-light f-14 f-w-400 ps-1">({leader.grade})</span>
                    </h6>
                  </div>
                </div>
                <span className="f-14 txt-primary">{leader.percentage}</span>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default ShinningStars;
