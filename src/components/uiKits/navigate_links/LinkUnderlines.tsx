import { Col } from "reactstrap";
import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, UnderlineLinks } from "@/data/uiKits/NavigateLinks";
import Link from "next/link";
import { Href } from "@/constants";

const LinkUnderlines = () => {
  return (
    <Col xxl="3" sm="6">
      <CommonCardWrapper heading={CardHeaderData.LinkUnderlines}>
        {UnderlineLinks.map((item, index) => (
          <p key={index}>
            <Link className={item.className} href={Href}>
              {item.title}
            </Link>
          </p>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default LinkUnderlines;
