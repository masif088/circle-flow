import { CommonCardWrapperType } from "@/types/uiKits";
import React from "react";
import { Card, CardBody, CardFooter, CardHeader } from "reactstrap";

const CommonCardWrapper: React.FC<CommonCardWrapperType> = ({
  heading,
  headerChildren,
  bodyClass,
  children,
  className,
  footer,
}) => {
  return (
    <Card className={className ? className : ""}>
      {(heading || headerChildren) && (
        <CardHeader className={heading?.class && heading.class}>
          {heading?.title && <h5 className="mb-0" dangerouslySetInnerHTML={{ __html: heading.title }} />}
          {heading?.subTitle && <p dangerouslySetInnerHTML={{ __html: heading.subTitle }} className="f-m-light mt-1" />}
          {headerChildren && headerChildren}
        </CardHeader>
      )}
      <CardBody className={bodyClass ? bodyClass : ""}>{children}</CardBody>
      {footer && <CardFooter className={footer.footerClass}>{footer.content}</CardFooter>}
    </Card>
  );
};

export default CommonCardWrapper;
