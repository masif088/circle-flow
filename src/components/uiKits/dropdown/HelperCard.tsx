import CommonCardWrapper from "@/components/shared/CardWrapper";
import { CardHeaderData, HelperCardData } from "@/data/uiKits/Dropdown";
import { Fragment, useState } from "react";
import { ButtonGroup, Col, Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "reactstrap";

const HelperCard = () => {
  const [openId, setOpenId] = useState(-1);
  const toggleId = (id: number) => {
    setOpenId((pre) => (pre == id ? -1 : id));
  };
  return (
    <Col lg="6" className="order-xxl-0 order-lg-4">
      <CommonCardWrapper heading={CardHeaderData.HelperCard} bodyClass="rtl-dropdown helper-cards">
        <div className="common-flex">
          {HelperCardData &&
            HelperCardData.map((item, index) => (
              <ButtonGroup key={index} className={item.divClass}>
                <Dropdown
                  isOpen={openId === index}
                  toggle={() => toggleId(index)}
                  direction={item.position ? item.position : "down"}
                >
                  <DropdownToggle caret={true} className={item.class} color={item.class} size={item.size}>
                    {item.text}
                  </DropdownToggle>
                  <DropdownMenu className="dropdown-block p-3 dark-form">
                    <li>
                      {item.menulist &&
                        item.menulist.map((item, index) => (
                          <Fragment key={index}>
                            {index === 0 ? (
                              <h6 className="fs-6 pb-2">{item.item}</h6>
                            ) : (
                              <DropdownItem className="helper-truncate px-0">{item.item}</DropdownItem>
                            )}
                          </Fragment>
                        ))}
                    </li>
                  </DropdownMenu>
                </Dropdown>
              </ButtonGroup>
            ))}
        </div>
      </CommonCardWrapper>
    </Col>
  );
};
export default HelperCard;
