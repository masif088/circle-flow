import CommonCardWrapper from "@/components/shared/CardWrapper";
import { AdditionalAlertData, CardHeaderData } from "@/data/uiKits/Alert";
import { Alert, Col } from "reactstrap";

const AdditionalAlert = () => {
  return (
    <Col sm="12">
      <CommonCardWrapper heading={CardHeaderData.AdditionalAlert} bodyClass="dark-alert alert-addition-content">
        {AdditionalAlertData &&
          AdditionalAlertData.map((item, index) => (
            <Alert color="transparent" className={`bg-light-${item.class}`} key={index}>
              <h5 className={`alert-heading pb-2 txt-${item.class}`}>{item.head}</h5>
              <p>{item.text}</p>
              <hr />
              <p className="mb-0">{item.subtext}</p>
            </Alert>
          ))}
      </CommonCardWrapper>
    </Col>
  );
};
export default AdditionalAlert;
