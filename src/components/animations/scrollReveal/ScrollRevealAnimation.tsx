import { Href, ImagePath } from "@/constants";
import { DocumentationCardTitle } from "@/data/animations/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import ScrollReveal from "scrollreveal";
import CommonCardWrapper from "../../shared/CardWrapper";
import ScrollRevealSetting from "./ScrollRevealSetting";

const ScrollRevealAnimation = () => {
  useEffect(() => {
    const sr = ScrollReveal();

    sr.reveal(".reveal", {
      duration: 800,
      delay: 400,
      reset: true,
      easing: "linear",
      scale: 1,
    });
  }, []);

  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardHeader>
            <h4>Scroll Reveal Example</h4>
          </CardHeader>
          <CardBody className="gallery my-gallery">
            <Row className="g-3">
              <Gallery>
                {Array.from({ length: 24 }).map((_, idx) => {
                  const num = idx + 1;
                  const paddedNum = `0${num}`;
                  return (
                    <Col xl="3" sm="6" className="reveal mb-3" key={num}>
                      <figure className="m-0" key={num}>
                        <Item
                          original={`${ImagePath}/big-lightgallry/${paddedNum}.jpg`}
                          thumbnail={`${ImagePath}/big-lightgallry/${paddedNum}.jpg`}
                          width="1300"
                          height="780"
                        >
                          {({ ref, open }) => (
                            <Link onClick={open} href={Href}>
                              <Image
                                className="img-thumbnail gallery-img-size"
                                ref={ref}
                                src={`${ImagePath}/lightgallry/${paddedNum}.jpg`}
                                alt={`Gallery image ${num}`}
                                width={100}
                                height={100}
                                unoptimized
                              />
                            </Link>
                          )}
                        </Item>
                      </figure>
                    </Col>
                  );
                })}
              </Gallery>
            </Row>
          </CardBody>
        </Card>
        <CommonCardWrapper heading={DocumentationCardTitle}>
          <div>
            <i className="text-muted">{"// The Below Function is example of how to initialize reveal"}</i>
            <div className="line">
              <span className="text-danger">if (Modernizr.csstransforms3d)</span>
              <span className="text-success">{"{"}</span>
              <br />
              {"window.sr = ScrollReveal();"}
              <br />
              {"sr.reveal('.reveal', {"}
              <br /> {"duration: 800,"}
              <br /> {"delay: 400,"}
              <br /> {"reset: true,"}
              <br /> {"easing: 'linear',"}
              <br /> {"scale: 1"}
              <br /> {"});"}
              <br />
              <span className="text-success">{" }"}</span>
            </div>
          </div>
        </CommonCardWrapper>
        <ScrollRevealSetting />
      </Col>
    </Row>
  );
};

export default ScrollRevealAnimation;
