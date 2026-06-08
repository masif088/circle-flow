import { Href, ImageGalleryTitle, ImagePath } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { MutableRefObject } from "react";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const GalleryGrid = () => {
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={ImageGalleryTitle} />
        <CardBody className="gallery my-gallery">
          <Row className="g-3">
            <Gallery>
              {dynamicNumber(12).map((item, index) => (
                <Col xl="3" md="4" xs="6" key={index}>
                  <figure className="m-0">
                    <Item
                      original={`${ImagePath}/big-lightgallry/0${item + 1}.jpg`}
                      thumbnail={`${ImagePath}/lightgallry/0${item + 1}.jpg`}
                      width="1300"
                      height="780"
                    >
                      {({ ref, open }) => (
                        <Link onClick={open} href={Href}>
                          <Image
                            className="img-thumbnail gallery-img-size"
                            ref={ref as unknown as MutableRefObject<HTMLImageElement>}
                            src={`${ImagePath}/lightgallry/0${item + 1}.jpg`}
                            alt={`Gallery image ${item + 1}`}
                            width={100}
                            height={100}
                            unoptimized
                          />
                        </Link>
                      )}
                    </Item>
                  </figure>
                </Col>
              ))}
            </Gallery>
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default GalleryGrid;
