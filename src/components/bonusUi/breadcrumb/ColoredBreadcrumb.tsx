import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, ColoredBreadcrumbData } from "@/data/bonusUi/Breadcrumb";
import { Breadcrumb, BreadcrumbItem, Col } from "reactstrap";

const ColoredBreadcrumb = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.ColoredBreadcrumb}>
        {ColoredBreadcrumbData.map((data) => (
          <Breadcrumb className={`breadcrumb-colored m-b-30 bg-${data.color}`} key={data.id}>
            {data.item.map((list, index) => (
              <BreadcrumbItem className="fw-bold mb-0" href={Href} key={index} active={index === 2 ? true : false}>
                {list}
              </BreadcrumbItem>
            ))}
          </Breadcrumb>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default ColoredBreadcrumb;
