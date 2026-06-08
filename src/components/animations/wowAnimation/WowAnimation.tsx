import { Href, ImagePath } from "@/constants";
import { WowAnimationData } from "@/data/animations/WowAnimation";
import "animate.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import Masonry from "react-masonry-css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, CardHeader, Col, Row } from "reactstrap";
import InstructionCards from "./InstructionCards";

const WowAnimation: React.FC = () => {
  const BreakpointColumnsObj = { default: 4, 1199: 3, 700: 2, 500: 1 };

  useEffect(() => {
    import("wowjs").then((module) => {
      const wowjs = module.default || module;

      if (wowjs && wowjs.WOW) {
        const wow = new wowjs.WOW({
          boxClass: "wow",
          animateClass: "animate__animated",
          offset: 0,
          mobile: true,
          live: true,
          scrollContainer: null,
          resetAnimation: true,
        });
        wow.init();
      } else {
        console.warn("WOW.js not properly imported, animations may not work");
      }
    });
  }, []);

  return (
    <Row>
      <Col sm="12">
        <Card>
          <CardHeader>
            <h4>WOW Example animation</h4>
          </CardHeader>
          <CardBody className="photoswipe-pb-responsive">
            <Gallery>
              <Row
                tag={Masonry}
                breakpointCols={BreakpointColumnsObj}
                className="gallery grid my-gallery"
                columnClassName="col-md-3 col-6 mb-4 grid-item"
              >
                {WowAnimationData.map((img) => (
                  <figure
                    key={img.id}
                    className={`m-0 wow animate__animated animate__${img.wow}`}
                    data-wow-delay={img.delay}
                    data-wow-duration={img.duration}
                    data-wow-iteration={img.iteration}
                  >
                    <Item original={`${ImagePath}/${img.big}`} width="850" height="500">
                      {({ ref, open }) => (
                        <Link href={Href} onClick={open}>
                          <Image
                            className="img-thumbnail common-img-size"
                            ref={ref}
                            src={`${ImagePath}/${img.thumb}`}
                            alt={`Image ${img.id}`}
                            width={100}
                            height={100}
                            unoptimized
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
        <InstructionCards />
      </Col>
    </Row>
  );
};

export default WowAnimation;
