import { Href, ImagePath } from "@/constants";
import { AosAnimationData } from "@/data/animations/AosAnimation";
import AOS from "aos";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Masonry from "react-masonry-css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import AdvancedSetting from "./AdvancedSetting";
import AnchorPlacement from "./AnchorPlacement";
import AnimationList from "./AnimationList";
import EasingFunction from "./EasingFunction";

const AosAnimation: React.FC = () => {
  const BreakpointColumnsObj = { default: 4, 1199: 3, 700: 2, 500: 1 };

  const [imagesLoaded, setImagesLoaded] = useState(0);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease",
      once: false,
      mirror: false,
      offset: 120,
    });
  }, []);

  useEffect(() => {
    if (imagesLoaded === AosAnimationData.length) {
      AOS.refresh();
    }
  }, [imagesLoaded]);

  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardHeader>
            <h5>AOS Example animation</h5>
          </CardHeader>
          <CardBody>
            <Gallery>
              <Row tag={Masonry}
                breakpointCols={BreakpointColumnsObj}
                className="grid my-gallery"
                columnClassName="col-md-3 col-sm-3 grid-item"
              >
                {AosAnimationData.map((img, idx) => (
                  <figure key={idx} className="m-0" data-aos={img.aos}>
                    <Item original={`${ImagePath}/${img.thumb}`} width="700" height="800">
                      {({ ref, open }) => (
                        <Link href={Href} onClick={open}>
                          <Image
                            className="img-thumbnail common-img-size"
                            ref={ref}
                            src={`${ImagePath}/${img.thumb}`}
                            alt="Image description"
                            width={100}
                            height={100}
                            unoptimized
                            onLoad={() => setImagesLoaded((prev) => prev + 1)}
                          />
                        </Link>
                      )}
                    </Item>
                  </figure>
                ))}
              </Row>
            </Gallery>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <h4>Init AOS</h4>
          </CardHeader>
          <CardBody>
            <div>
              <i className="text-muted">{"// The Below Function is example of how to initialize reveal"}</i>
              <div className="line">
                <span>&lt;script&gt;</span>
                <br />
                <code>AOS.init();</code>
                <br />
                <span>&lt;/script&gt;</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h5>How to use it?</h5>
            <p className="f-m-light mt-1">
              All you have to do is to add <code>data-aos</code> attribute to html element, like so:
            </p>
          </CardHeader>
          <CardBody>
            <div className="txt-primary">
              <span>&lt;</span>div data-aos=&quot;animation_name&quot;<span>&gt;</span>
            </div>
          </CardBody>
        </Card>

        <AdvancedSetting />
        <AnimationList />
        <AnchorPlacement />
        <EasingFunction />
      </Col>
    </Row>
  );
};

export default AosAnimation;
