import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { DynamicFormFieldTitle } from "@/constants";
import { DynamicFormFieldSubTitle } from "@/data/forms/FormControls";
import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";
import DynamicField from "./DynamicField";

const DynamicFormField = () => {
  const [data, setData] = useState<number[]>([]);

  const addField = () => {
    setData((prev) => [...prev, prev.length + 1]);
  };

  const removeValue = (item: number) => {
    setData(
      data.filter((value) => {
        return value !== item;
      })
    );
  };

  return (
    <Col lg="6">
      <Card>
        <CommonCardHeader title={DynamicFormFieldTitle} span={DynamicFormFieldSubTitle} />
        <CardBody>
          <div className="dynamic-form-field">
            <div className="panel panel-default">
              <div className="panel-body">
                <div id="cart_fields"></div>
                <DynamicField add={addField} />
                {data.map((item: number, index: number) => (
                  <DynamicField
                    key={index}
                    remove={(item: number) => removeValue(item)}
                    item={item}
                    btnColor="danger"
                  />
                ))}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DynamicFormField;
