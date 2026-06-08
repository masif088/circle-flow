import { ImagePath } from "@/constants";
import { ProductsData, UsersData } from "@/data/Users";
import Image from "next/image";
import { Card, CardBody, CardHeader, UncontrolledTooltip } from "reactstrap";

const RecentActivity = () => {
  return (
    <div className="notification">
      <Card>
        <CardHeader>
          <h5>Recent Activity</h5>
        </CardHeader>
        <CardBody className="dark-timeline">
          <ul>
            <li className="d-flex">
              <div className="activity-dot-primary"></div>
              <div className="w-100 ms-3">
                <p className="d-flex justify-content-between mb-2">
                  <span className="date-content light-background">12th Feb, 2024 </span>
                  <span>Today</span>
                </p>
                <h6>
                  Freelance Project Discussion<span className="dot-notification"></span>
                </h6>
                <span className="c-o-light">
                  worked hard with the client to make sure the design reflects their objectives and brand identity.
                </span>
                <span className="c-o-light">
                  Optimised the website for quicker loads by implementing a responsive layout.
                </span>
              </div>
            </li>
            <li className="d-flex">
              <div className="activity-dot-warning"></div>
              <div className="w-100 ms-3">
                <p className="d-flex justify-content-between mb-2">
                  <span className="date-content light-background">12th Feb, 2024 </span>
                  <span>02:00 PM</span>
                </p>
                <h6>
                  Brand Collaboration<span className="dot-notification"></span>
                </h6>
                <span className="c-o-light">
                  improved the user experience by using a sleek, contemporary style that matches the brand&apos;s urban,
                  smart look.
                </span>
                <span className="c-o-light">
                  Multimedia components, including infographic and films, were used to improve user interaction and
                  communicate the campaign&apos;s impact.
                </span>
                <div className="recent-images">
                  <ul>
                    {ProductsData.map((product, index) => (
                      <li key={index}>
                        <div className="recent-img-wrap">
                          <Image
                            src={`${ImagePath}/${product.path}`}
                            alt={product.alt}
                            width={40}
                            height={40}
                            unoptimized
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
            <li className="d-flex">
              <div className="activity-dot-primary"></div>
              <div className="w-100 ms-3">
                <p className="d-flex justify-content-between mb-2">
                  <span className="date-content light-background">08th Feb, 2024 </span>
                  <span>5 days ago</span>
                </p>
                <h6>
                  Review of Project and Milestones<span className="dot-notification"></span>
                </h6>
                <span className="c-o-light">
                  Having the objective of developing an aesthetically attractive and intuitive e-commerce platform for
                  Multikart and Fastkart.
                </span>
                <span className="c-o-light">
                  This entails being aware of the target market, the brand&apos;s goal, and the particular features that
                  the website must have.
                </span>
              </div>
            </li>
            <li className="d-flex">
              <div className="activity-dot-warning"></div>
              <div className="w-100 ms-3">
                <p className="d-flex justify-content-between mb-2">
                  <span className="date-content light-background">05th Feb, 2024 </span>
                  <span>8 days ago</span>
                </p>
                <h6>
                  Wireframing Designs<span className="dot-notification"></span>
                </h6>
                <span className="c-o-light mb-1">
                  Any type of group project could have a central idea. Transfer information using the theme so that
                  members of your team can comprehend it.
                </span>
                <div className="project-teammate">
                  <ul className="common-f-start">
                    {UsersData.map((user) => (
                      <li key={user.id}>
                        {user.img ? (
                          <Image
                            id={`tooltip-${user.id}`}
                            className="common-circle"
                            src={`${ImagePath}/${user.img}`}
                            width={40}
                            height={40}
                            unoptimized
                            alt={user.img}
                          />
                        ) : (
                          <div id={`tooltip-${user.id}`} className={`common-circle bg-lighter-${user.bg}`}>
                            {user.initial}
                          </div>
                        )}
                        <UncontrolledTooltip target={`tooltip-${user.id}`}>{user.name}</UncontrolledTooltip>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          </ul>
        </CardBody>
      </Card>
    </div>
  );
};

export default RecentActivity;
