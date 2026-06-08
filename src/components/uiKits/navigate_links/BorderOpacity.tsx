import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { BorderLinks, CardHeaderData } from "@/data/uiKits/NavigateLinks";
import Link from "next/link";
import { Col } from "reactstrap";

const BorderOpacity = () => {
  return (
    <Col xxl="3" sm="6">
      <CommonCardWrapper heading={CardHeaderData.BorderOpacity} bodyClass="border-opacity-wrapper">
        {BorderLinks.map((item, index) => (
          <div className={item.className} key={index}>
            <Link href={Href}>{item.title}</Link>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default BorderOpacity;
