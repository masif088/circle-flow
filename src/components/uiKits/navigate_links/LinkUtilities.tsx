import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { CardHeaderData, LinkStyles } from "@/data/uiKits/NavigateLinks";
import Link from "next/link";
import { Col } from "reactstrap";

const LinkUtilities = () => {
  return (
    <Col xxl="3" sm="6">
      <CommonCardWrapper heading={CardHeaderData.LinkUtilities}>
        {LinkStyles.map((item, index) => (
          <p key={index}>
            <Link
              className={`${item.className} link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover`}
              href={Href}
            >
              {item.title}
            </Link>
          </p>
        ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default LinkUtilities;
