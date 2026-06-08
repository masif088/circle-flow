import { CardHeaderProp } from "@/types/uiKits";
import { Fragment } from "react";
import { CardHeader } from "reactstrap";

const CommonCardHeader: React.FC<CardHeaderProp> = ({ title, span, headClass, icon, tagClass, tag }) => {
  return (
    <CardHeader className={headClass ? headClass : ""}>
      <h5 className={tagClass ? tagClass : ""}>
        {icon && icon}
        {title}
      </h5>
      {span &&
        (tag ? (
          <span>
            {span.map((data, index) => (
              <Fragment key={index}>
                {data?.text} {data.code && <code>{data.code}</code>} {data.mark && <mark>{data.mark}</mark>}
              </Fragment>
            ))}
          </span>
        ) : (
          <p className="f-m-light mt-1">
            {span.map((data, index) => (
              <Fragment key={index}>
                {data?.text} {data.code && <code>{data.code}</code>} {data.mark && <mark>{data.mark}</mark>}
              </Fragment>
            ))}
          </p>
        ))}
    </CardHeader>
  );
};

export default CommonCardHeader;
