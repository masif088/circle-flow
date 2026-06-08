import SvgIcon from "@/utils/SvgIcon";
import { Fragment } from "react";
import { Card, Col } from "reactstrap";

const RibbonsCard = () => {
  return (
    <Fragment>
      <Col xl="4" md="6">
        <Card className="vertical-left-animate">
          <div className="ribbon-wrapper border border-1 alert-light-light">
            <div className="ribbon ribbon-success ribbon-bookmark">
              <span>Latest</span>
              <i className="fa fa-bolt" />
            </div>
            <p>
              Ribbon designs use the class of <b>ribbon-bookmark & vertical-left-animate</b> through create top-start
              ribbon and common class use {"ribbon"}.
            </p>
          </div>
        </Card>
      </Col>
      <Col xl="4" md="6">
        <Card className="triangular-ribbon">
          <div className="ribbon-wrapper border border-1">
            <div className="ribbon triangular-ribbon-box">
              <div>
                <SvgIcon iconId="pricing" />
              </div>
            </div>
            <p>
              Ribbon designs use the class of <b>triangular-ribbon-box</b> through create top-start ribbon and common
              class use {"ribbon"}.
            </p>
          </div>
        </Card>
      </Col>
      <Col xl="4" md="6">
        <Card className="vertical-ribbon-animate">
          <div className="ribbon-vertical-right-wrapper border border-1 vertical-rp-space alert-light-light">
            <div className="ribbon ribbon-bookmark ribbon-vertical-right ribbon-warning">
              <div>
                <i className="fa fa-bolt" />
                <span>FlashSale</span>
              </div>
            </div>
            <p>
              Ribbon designs use the class of <b>ribbon-vertical-right & ribbon-bookmark</b> through create top-end
              ribbon and common class use {"ribbon"}.
            </p>
          </div>
        </Card>
      </Col>
    </Fragment>
  );
};

export default RibbonsCard;
