import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/bonusUi/BasicCard";
import { Col } from "reactstrap";

const BasicCard = () => {
  return (
    <Col sm="12" xl="6">
      <CommonCardWrapper heading={CardHeaderData.BasicCard}>
        <p className="mb-0">
          Tabs have long been used to show alternative views of the same group of information tabs in software. Known as
          <b>“module tabs”</b> , these are still used today in web sites. For instance, airline companies such as
          Ryanair, easyJet and AirMalta use module tabs to enable the user to switch between bookings for flights,
          hotels and car hire.
        </p>
      </CommonCardWrapper>
    </Col>
  );
};
export default BasicCard;
