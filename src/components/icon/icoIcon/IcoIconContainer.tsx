import { IcoIconData } from "@/data/icons/IcoIcon";
import { Fragment, useCallback, useState } from "react";
import { Container, Row } from "reactstrap";
import IconMarkUp from "../common/IconMarkUp";
import IcoIconBody from "./IcoIconBody";

const IcoIconContainer = () => {
  const [iconTag, setIconTag] = useState({ iconTag: "" });
  const [icon, setIcon] = useState({ icon: "" });
  const [iconFClass, setIconFClass] = useState({ iconFClass: "" });
  const callback = useCallback((tag: string) => {
    setIconTag({
      iconTag: '<i className="icofont icofont-' + tag + '"></i>',
    });
    setIcon({
      icon: "icofont icofont-" + tag + " fa-2x",
    });
    setIconFClass({
      iconFClass: "icofont icofont-" + tag,
    });
  }, []);
  return (
    <Fragment>
      <Container fluid>
        <Row>
          {IcoIconData.map((data, i) => (
            <IcoIconBody key={i} iconType={data.icons} title={data.title} parentCallback={callback} />
          ))}
        </Row>
      </Container>
      <IconMarkUp iconTag={iconTag} icon={icon} iconFClass={iconFClass} />
    </Fragment>
  );
};
export default IcoIconContainer;
