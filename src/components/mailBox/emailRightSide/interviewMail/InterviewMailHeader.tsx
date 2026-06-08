import { MailHeader } from "@/data/MailBox";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { handleInterview } from "@/redux/reducers/MailBoxSlice";
import SvgIcon from "@/utils/SvgIcon";
import { Fragment, useState } from "react";
import { Tooltip } from "reactstrap";

const InterviewMailHeader = () => {
  const dispatch = useAppDispatch();
  const [openTooltip, setOpenTooltip] = useState<number | null>(null);
  const { openEmail } = useAppSelector((state) => state.mailBox);

  const toggle = (index: number) => {
    setOpenTooltip(openTooltip !== index ? index : null);
  };

  return (
    <div className="mail-header-wrapper header-wrapper1">
      <div className="mail-header1">
        <div className="light-square" onClick={() => dispatch(handleInterview(false))}>
          <SvgIcon className="btn-email" iconId="back-arrow" />
        </div>
        <span>{openEmail?.message}</span>
      </div>
      <div className="mail-body1">
        {MailHeader.map((data, i) => (
          <Fragment key={i}>
            <div className="light-square" id={`light-${data.icon}`} onClick={() => toggle(i)}>
              <SvgIcon iconId={data.icon} className={data.className ? data.className : ""} />
            </div>
            <Tooltip placement="top" isOpen={openTooltip === i} target={`light-${data.icon}`} toggle={() => toggle(i)}>
              {data.tooltip}
            </Tooltip>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default InterviewMailHeader;
