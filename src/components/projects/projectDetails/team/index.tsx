import { Href, ImagePath } from "@/constants";
import { TeamData } from "@/data/Projects";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, Progress } from "reactstrap";

const Team = () => {
  return (
    <Card>
      <CardBody>
        <div className="main-team-box">
          {TeamData.map((data, index) => (
            <div key={index}>
              <div className="team-box">
                <div className="team-box-circle">
                  <Image
                    className="img-fluid rounded-circle"
                    src={`${ImagePath}/${data.path}`}
                    alt="user"
                    width={70}
                    height={100}
                    unoptimized
                  />
                </div>
                <div className="team-box-content">
                  <h6>
                    <Link href={Href}>{data.name}</Link>
                  </h6>
                  <p className="mb-0">{data.dep}</p>
                  <div className="pt-3">
                    <div className="common-space">
                      <p className="mb-0">Task</p>
                      <span>
                        {data.totalOutOf} /<span>&nbsp; {data.total}</span>
                      </span>
                    </div>
                    <div className="progress">
                      <Progress color={data.color} bar value={data.progressValue}></Progress>
                    </div>
                  </div>
                </div>
                <div className="team-box-footer">
                  <div className="common-space">
                    {data.FooterData.map((item, i) => (
                      <div key={i}>
                        <h6>{item.amount}</h6>
                        <p className="mb-0">{item.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};
export default Team;
