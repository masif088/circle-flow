import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Home, Href, Progress, UIKits } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Breadcrumb";
import { Breadcrumb, BreadcrumbItem, Col } from "reactstrap";

const DividerBreadcrumb = () => {
  return (
    <Col sm="6">
      <CommonCardWrapper heading={CardHeaderData.DividerBreadcrumb}>
        <Breadcrumb className="breadcrumb-icon">
          <BreadcrumbItem href={Href} tag={"a"}>
            {Home}
          </BreadcrumbItem>
          <BreadcrumbItem active>{UIKits}</BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb className="m-0 breadcrumb-icon">
          <BreadcrumbItem tag={"a"} href={Href}>
            {Home}
          </BreadcrumbItem>
          <BreadcrumbItem tag={"a"} href={Href}>
            {UIKits}
          </BreadcrumbItem>
          <BreadcrumbItem active>{Progress}</BreadcrumbItem>
        </Breadcrumb>
      </CommonCardWrapper>
    </Col>
  );
};
export default DividerBreadcrumb;
