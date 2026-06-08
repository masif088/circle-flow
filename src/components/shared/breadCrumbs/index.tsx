import { DefaultRoute } from "@/constants";
import { BreadCrumbsProps } from "@/types/layout";
import SvgIcon from "@/utils/SvgIcon";
import Link from "next/link";
import { Breadcrumb, BreadcrumbItem, Col, Container, Row } from "reactstrap";

const BreadCrumbs: React.FC<BreadCrumbsProps> = ({ mainTitle, parent }) => {
  return (
    <Container fluid>
      <div className="page-title">
        <Row>
          <Col sm={6}>
            <h3>{mainTitle}</h3>
          </Col>
          <Col sm={6}>
            <Breadcrumb>
              <BreadcrumbItem>
                <Link href={DefaultRoute}>
                  <SvgIcon className="stroke-icon" iconId="stroke-home" />
                </Link>
              </BreadcrumbItem>
              <BreadcrumbItem>{parent}</BreadcrumbItem>
              <BreadcrumbItem active>{mainTitle}</BreadcrumbItem>
            </Breadcrumb>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default BreadCrumbs;
