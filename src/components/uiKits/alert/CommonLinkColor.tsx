import CommonCardWrapper from "@/components/shared/CardWrapper";
import { Href } from "@/constants";
import { LinkColorProps } from "@/types/uiKits";
import { Fragment } from "react";
import { Alert, Col, Row } from "reactstrap";

const CommonLinkColor: React.FC<LinkColorProps> = ({ title, data, text, bodyClass, icon }) => {
  return (
    <Col xl="12">
      <CommonCardWrapper heading={title} bodyClass={bodyClass}>
        <Row>
          {data &&
            data.map((item, index) => (
              <Col xl="6" key={index}>
                {item.data &&
                  item.data.map((item, index) => (
                    <Fragment key={index}>
                      {text && <p className="mb-1">{item.text}</p>}
                      <Alert color={item.class}>
                        {icon && <div>{item.icons}</div>}
                        <p className={`txt-${item.textClass}`}>
                          This
                          <a className={`alert-link txt-${item.textClass} mx-1`} href={Href}>
                            {`"${item.alertText}"`}
                          </a>
                          class can be used to create an alert like this one.
                        </p>
                      </Alert>
                    </Fragment>
                  ))}
              </Col>
            ))}
        </Row>
      </CommonCardWrapper>
    </Col>
  );
};
export default CommonLinkColor;
