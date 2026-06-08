import CommonCardWrapper from "@/components/shared/CardWrapper";
import { BasicDropdownProps } from "@/types/uiKits";
import { Fragment } from "react";
import DropdownCommon from "./DropdownCommon";

const BasicDropdown: React.FC<BasicDropdownProps> = ({ title, colClass, bodyClass, data, toggleClass }) => {
  return (
    <div className={colClass}>
      <CommonCardWrapper heading={title} bodyClass={bodyClass}>
        <div className="common-flex">
          {data &&
            data.map((item, index) => (
              <Fragment key={index}>
                <DropdownCommon item={item} toggleClass={toggleClass} />
              </Fragment>
            ))}
        </div>
      </CommonCardWrapper>
    </div>
  );
};
export default BasicDropdown;
