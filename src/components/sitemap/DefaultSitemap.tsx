import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";
import { DashboardData } from "@/data/Sitemap";
import Link from "next/link";
import { Href } from "@/constants";

const DefaultSitemap = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title="Default Sitemap" />
        <CardBody className="default-sitemap">
          <Row className="g-5">
            {DashboardData.map((section, index) => (
              <Col xxl="3" md="4" sm="6" className="box-col-4" key={index}>
                <h6 className="sub-title">{section.title}</h6>
                <div className="common-flex">
                  {section.links.map((link, i) => (
                    <Link href={Href} key={i}>
                      {link}
                    </Link>
                  ))}
                </div>
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};
export default DefaultSitemap;
