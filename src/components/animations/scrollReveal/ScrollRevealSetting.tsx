import { ScrollRevealSettings } from "@/data/animations/ScrollReveal";
import { Fragment } from "react";
import { Card, CardBody, CardHeader } from "reactstrap";

const ScrollRevealSetting = () => {
  return (
    <Card>
      <CardHeader>
        <h5>Scroll Reveal Settings options</h5>
      </CardHeader>
      <CardBody>
        {ScrollRevealSettings.map((item, index) => (
          <div className="p-b-15" key={index}>
            <i className="text-muted">
              {item.comment.split("\n").map((line, i) => (
                <Fragment key={i}>
                  {line}
                  <br />
                </Fragment>
              ))}
            </i>
            <div className="line">
              {item.properties.map((prop, i) => (
                <Fragment key={i}>
                  {prop.name}: <span className="text-danger">{prop.value}</span>
                  {i < item.properties.length - 1 && ", "}
                  <br />
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </CardBody>
    </Card>
  );
};

export default ScrollRevealSetting;
