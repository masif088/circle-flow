import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BonusUi, BreadcrumbTitle, Href } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Breadcrumb";
import { Breadcrumb, BreadcrumbItem, Col } from "reactstrap";

const WithIconBreadcrumb = () => {
  return (
    <Col sm="6">
      <CommonCardWrapper heading={CardHeaderData.WithIconBreadcrumb}>
        <Breadcrumb className="bg-white p-l-0">
          <BreadcrumbItem href={Href} tag={"a"}>
            <i className="fa fa-home" />
          </BreadcrumbItem>
          <BreadcrumbItem active>{BonusUi}</BreadcrumbItem>
        </Breadcrumb>
        <Breadcrumb className="bg-white m-b-0 p-b-0 p-l-0">
          <BreadcrumbItem tag={"a"} href={Href}>
            <i className="fa fa-home" />
          </BreadcrumbItem>
          <BreadcrumbItem href={Href}>{BonusUi}</BreadcrumbItem>
          <BreadcrumbItem active>{BreadcrumbTitle}</BreadcrumbItem>
        </Breadcrumb>
      </CommonCardWrapper>
    </Col>
  );
};
export default WithIconBreadcrumb;
