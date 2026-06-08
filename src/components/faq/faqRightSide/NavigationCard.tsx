import { AskQuestion, Navigation } from "@/constants";
import { NavigationData } from "@/data/FAQ";
import Link from "next/link";
import { Fragment } from "react";
import { MessageSquare, Settings } from "react-feather";
import { Badge, Button, Card, CardBody, CardHeader, Col } from "reactstrap";

const NavigationCard = () => {
  return (
    <Col lg="12">
      <Card className="card-mb-faq">
        <CardHeader className="faq-header pb-0">
          <h5>{Navigation}</h5>
          <Settings />
        </CardHeader>
        <CardBody className="faq-body">
          <div className="navigation-btn">
            <Button color="primary" className="d-flex justify-content-center">
              <MessageSquare className="m-r-10" /> {AskQuestion}
            </Button>
          </div>
          <div className="navigation-option">
            {NavigationData.map((data) => (
              <Fragment key={data.id}>
                <ul className="simple-list">
                  {data.child.map((item) => (
                    <li key={item.id}>
                      <Link href={item.link}>
                        {item.icon} {item.text}
                      </Link>
                      {item.badge && (
                        <Badge color="primary" className="pull-right" pill>
                          {item.badge}
                        </Badge>
                      )}
                    </li>
                  ))}
                </ul>
                {data.id !== NavigationData.length && <hr />}
              </Fragment>
            ))}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default NavigationCard;
