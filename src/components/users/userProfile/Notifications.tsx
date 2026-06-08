import { ImagePath } from "@/constants";
import { UserNotifications } from "@/data/Users";
import Image from "next/image";
import { Fragment } from "react";
import { Card, CardBody, CardHeader } from "reactstrap";

const Notifications = () => {
  return (
    <Card>
      <CardHeader>
        <h5>Notifications</h5>
      </CardHeader>
      <CardBody>
        <div className="user-notifications">
          {UserNotifications.map((periodData, index) => (
            <Fragment key={index}>
              <h6>{periodData.period}</h6>
              <ul className="list-unstyled">
                {periodData.notifications.map((notification) => (
                  <li key={notification.id}>
                    <div>
                      <Image
                        className="img-fluid"
                        src={`${ImagePath}/${notification.image}`}
                        alt={notification.alt}
                        width={42}
                        height={50}
                        unoptimized
                      />
                      <div>
                        <p>
                          {notification.title}
                          <span className="ps-2">{notification.time}</span>
                        </p>
                        <span>{notification.description}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default Notifications;
