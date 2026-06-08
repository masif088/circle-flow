import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData } from "@/data/uiKits/Alert";
import { useState } from "react";
import { Alert, Button, Col } from "reactstrap";

const LiveAlert = () => {
  const [data, setData] = useState<number[]>([]);
  const removeValue = (item: number) => {
    setData(
      data.filter((value) => {
        return value !== item;
      })
    );
  };

  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.LiveAlert} bodyClass="dark-txt">
        {data.map((item: number, index: number) => (
          <Alert color="light-dark" key={index} toggle={() => removeValue(item)}>
            <div>Nice, you triggered this alert message!</div>
          </Alert>
        ))}
        <Button color="dark" onClick={() => setData((prev) => [...prev, prev.length + 1])}>
          Show live alert
        </Button>
      </CommonCardWrapper>
    </Col>
  );
};

export default LiveAlert;
