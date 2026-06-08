import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BasicTables, BootstrapArrow, HomeArrow, Href, TablesArrow } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Breadcrumb";
import { Breadcrumb, BreadcrumbItem, Col } from "reactstrap";

const VariationBreadcrumb = () => {
  return (
    <Col sm="6">
      <CommonCardWrapper heading={CardHeaderData.VariationBreadcrumb}>
        <Breadcrumb className="breadcrumb-no-divider mb-0 gap-2">
          <BreadcrumbItem className="mb-1 mb-xl-0 px-1" tag="a" href={Href}>
            {HomeArrow}
          </BreadcrumbItem>
          <BreadcrumbItem className="ps-0 mb-1 mb-xl-0 px-1" tag="a" href={Href}>
            {TablesArrow}
          </BreadcrumbItem>
          <BreadcrumbItem className="ps-0 mb-1 mb-xl-0 px-1" tag="a" href={Href}>
            {BootstrapArrow}
          </BreadcrumbItem>
          <BreadcrumbItem className="ps-0" active>
            {BasicTables}
          </BreadcrumbItem>
        </Breadcrumb>
      </CommonCardWrapper>
    </Col>
  );
};
export default VariationBreadcrumb;
