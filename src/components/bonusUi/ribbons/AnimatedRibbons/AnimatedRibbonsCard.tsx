import { Href } from "@/constants";
import SvgIcon from "@/utils/SvgIcon";
import Link from "next/link";
import { Fragment } from "react";
import { Card, Col } from "reactstrap";
const AnimatedRibbonsCard = () => {
  return (
    <Fragment>
      <Col xl="4" md="6">
        <div className="vertical-ribbon-animate">
          <div className="ribbon-vertical-right-wrapper border border-1 vertical-rp-space">
            <div className="ribbon ribbon-vertical-right ribbon-secondary ribbon-bottom-arrow">
              <span>10% OFF</span>
            </div>
            <p>
              Ribbon designs use the class of <b>ribbon-vertical-right-wrapper & ribbon-bottom-arrow</b> through create
              top-start ribbon and common class use {"ribbon"}.
            </p>
          </div>
        </div>
      </Col>
      <Col xl="4" md="6">
        <Card>
          <div className="animated-ribbon ribbon-wrapper smooth-animate border border-1 alert-light-light">
            <p className="mb-0">
              Ribbon designs use the class of <b>animated-ribbon & smooth-animate</b> through create bottom-end ribbon
              and common class use {"ribbon"}.
            </p>
            <div className="box">
              <div className="ribbon">
                <i className="back" />
                <i className="front">
                  <span>Upcoming</span>
                </i>
              </div>
            </div>
            <div className="box-svg">
              <SvgIcon className="ribbon-svg" iconId="ribbon" />
            </div>
          </div>
        </Card>
      </Col>
      <Col xl="4" md="6">
        <Card>
          <div className="ribbon-wrapper smooth-animate border border-1">
            <p>
              Ribbon designs use the class of <b>smooth-animate</b> through create top-start ribbon and common class use{" "}
              {"ribbon"}.
            </p>
            <div className="box">
              <Link className="media-image" href={Href}>
                <span className="label label-new">Hot</span>
              </Link>
            </div>
          </div>
        </Card>
      </Col>
    </Fragment>
  );
};

export default AnimatedRibbonsCard;
