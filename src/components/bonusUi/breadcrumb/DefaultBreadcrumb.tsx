import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Alert, Home, Href, UIKits } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Breadcrumb";
import { Breadcrumb, BreadcrumbItem, Col } from "reactstrap";

const DefaultBreadcrumb = () => {
  return (
    <Col sm="6">
      <CommonCardWrapper heading={CardHeaderData.DefaultBreadcrumb}>
        <Breadcrumb>
          <BreadcrumbItem href={Href} tag={"a"}>
            {Home}
          </BreadcrumbItem>
          <BreadcrumbItem active>{UIKits}</BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb className="m-0">
          <BreadcrumbItem tag={"a"} href={Href}>
            {Home}
          </BreadcrumbItem>
          <BreadcrumbItem tag={"a"} href={Href}>
            {UIKits}
          </BreadcrumbItem>
          <BreadcrumbItem active>{Alert}</BreadcrumbItem>
        </Breadcrumb>
      </CommonCardWrapper>
    </Col>
  );
};
export default DefaultBreadcrumb;
