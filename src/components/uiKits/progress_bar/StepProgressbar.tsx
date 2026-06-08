import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, StepProgressItems } from "@/data/uiKits/ProgressBar";
import { useState } from "react";
import { Check } from "react-feather";
import { Col } from "reactstrap";

const StepProgressbar = () => {
  const [data, setData] = useState([...StepProgressItems]);

  const activeToggle = (number: number) => {
    const newData = data.map((item) => {
      if (item.number <= number) {
        return { ...item, isActive: true };
      } else {
        return { ...item, isActive: false };
      }
    });
    setData(newData);
  };

  return (
    <Col xxl="6" className="box-col-12">
      <CommonCardWrapper heading={CardHeaderData.StepProgressbar} bodyClass="progress-showcase step-progress-wrapper">
        <div className="step-progress-box">
          <ul className="custom-scrollbar">
            {data.map((item, index) => (
              <li key={index} className="mr-0">
                {item.icon}
                <div
                  className={`p-step ${item.stepClass} ${item.isActive ? "active" : ""}`}
                  onClick={() => activeToggle(item.number)}
                >
                  {item.isActive ? <Check className="bookmark-search" /> : <p>{item.number}</p>}
                </div>
                <h6>{item.label}</h6>
              </li>
            ))}
          </ul>
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default StepProgressbar;
