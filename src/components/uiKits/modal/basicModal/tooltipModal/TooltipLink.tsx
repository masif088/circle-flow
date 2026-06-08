import { Href } from "@/constants";
import { TooltipData } from "@/data/uiKits/Modal";
import Link from "next/link";
import { Fragment, useState } from "react";
import { Tooltip } from "reactstrap";

const TooltipLink = () => {
  const [tooltips, setTooltips] = useState<{ [key: string]: boolean }>({});

  const toggleTooltip = (id: string) => {
    setTooltips((prevTooltips) => ({
      ...prevTooltips,
      [id]: !prevTooltips[id],
    }));
  };
  return (
    <Fragment>
      <h5>Tooltips in a modal</h5>
      <p className="mt-2">
        {TooltipData.map(({ id, content, text }) => (
          <Fragment key={id}>
            <Link className="txt-primary" href={Href} id={id}>
              {content}
            </Link>
            {text}
            <Tooltip autohide={true} isOpen={tooltips[id] || false} target={id} toggle={() => toggleTooltip(id)}>
              Tooltip
            </Tooltip>
          </Fragment>
        ))}
      </p>
    </Fragment>
  );
};
export default TooltipLink;
