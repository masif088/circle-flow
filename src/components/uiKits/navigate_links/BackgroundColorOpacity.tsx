import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { BgLinks, CardHeaderData } from "@/data/uiKits/NavigateLinks";
import Link from "next/link";
import { Col } from "reactstrap";

const BackgroundColorOpacity = () => {
  return (
    <Col xxl="3" sm="6">
      <CommonCardWrapper heading={CardHeaderData.BackgroundColorOpacity} bodyClass="bg-opacity-wrapper">
        {BgLinks.map((item, index) => (
          <div className={item.className} key={index}>
            <Link href={Href}>{item.title}</Link>
          </div>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default BackgroundColorOpacity;
