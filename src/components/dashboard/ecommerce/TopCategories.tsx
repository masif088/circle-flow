import { ImagePath } from "@/constants";
import { ActivityList, CategoriesList } from "@/data/dashboard/ECommerce";
import Image from "next/image";
import { Card, CardBody, CardHeader, Col } from "reactstrap";

const TopCategories = () => {
  return (
    <Col xxl="2" xl="3" md="4" className="grid-ed-none box-col-none d-xxl-block d-none">
      <Card>
        <CardHeader className="card-no-border">
          <h5>Top Categories</h5>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="categories-list">
            {CategoriesList.map((cat) => (
              <li key={cat.id} className="d-flex">
                <div className="bg-light">
                  <Image src={`${ImagePath}/${cat.image}`} alt={cat.alt} width={40} height={40} unoptimized />
                </div>
                <div>
                  <h6 className="mb-0">
                    <a href={cat.link}>{cat.title}</a>
                  </h6>
                  <span className="f-light f-12 f-w-500">{cat.count}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="recent-activity notification">
            <h5>Recent Activity</h5>
            <ul className="activity-list">
              <li className="d-flex">
                <div className="activity-dot-primary"></div>
                <div className="w-100 ms-3">
                  <p className="d-flex justify-content-between mb-2">
                    <span className="date-content light-background">8th March, 2025 </span>
                  </p>
                  <h6>
                    Added New Items<span className="dot-notification"></span>
                  </h6>
                  <span className="f-light">Its arms extended outward to reveal a padded, angled arm</span>
                  <div className="recent-images">
                    <ul>
                      <li>
                        <div className="recent-img-wrap">
                          <Image
                            src={`${ImagePath}/dashboard-2/product/1.png`}
                            width={32}
                            height={32}
                            unoptimized
                            alt="chair"
                          />
                        </div>
                      </li>
                      <li>
                        <div className="recent-img-wrap">
                          <Image
                            src={`${ImagePath}/dashboard-2/product/2.png`}
                            width={32}
                            height={32}
                            unoptimized
                            alt="chair"
                          />
                        </div>
                      </li>
                      <li>
                        <div className="recent-img-wrap">
                          <Image
                            src={`${ImagePath}/dashboard-2/product/3.png`}
                            width={32}
                            height={32}
                            unoptimized
                            alt="men t-shirt"
                          />
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
              {ActivityList.map((activity) => (
                <li key={activity.id} className="d-flex">
                  <div className={activity.dotClass}></div>
                  <div className="w-100 ms-3">
                    <p className="d-flex justify-content-between mb-2">
                      <span className="date-content light-background">{activity.date}</span>
                    </p>
                    <h6>
                      {activity.title}
                      <span className="dot-notification"></span>
                    </h6>
                    <span>{activity.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TopCategories;
