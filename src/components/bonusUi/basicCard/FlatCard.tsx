import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/BasicCard";
import { Col } from "reactstrap";

const FlatCard = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.FlatCard}>
        <p className="mb-0">
          A navigation bar is a particularly important feature because it allows visitors to quickly and easily find
          <b> important pages on your website</b> , like your blog, product pages, pricing, contact info, and
          documentation. This improves the chances of visitors browsing your site longer, which can boost your page
          views and reduce your bounce rate.
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default FlatCard;
