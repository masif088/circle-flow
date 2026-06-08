import { Search } from "@/constants";
import { Input } from "reactstrap";
import EmailNavTab from "./EmailNavTab";
import RightDropDown from "./RightDropDown";

const EmailHeader = ({ triggerLoading }: { triggerLoading: () => void }) => {
  return (
    <div className="mail-header-wrapper">
      <div className="mail-header">
        <div className="form-check form-check-inline m-0">
          <Input className="checkbox-primary" type="checkbox" />
          <EmailNavTab />
        </div>
      </div>
      <div className="mail-body">
        <div className="mail-search d-flex-align-items-center">
          <Input type="text" placeholder={Search} />
          <i className="fa fa-search" />
        </div>
        <div className="light-square block-btn-1" onClick={() => triggerLoading()}>
          <i className="fa fa-refresh" />
        </div>
        <div className="light-square bg-light-danger">
          <i className="fa fa-trash txt-danger" />
        </div>
        <RightDropDown />
      </div>
    </div>
  );
};

export default EmailHeader;
