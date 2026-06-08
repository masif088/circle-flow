import { descriptionGallery2, Href, ImagePath, MasonryDescriptionTitle, PortfolioTitle } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Masonry from "react-masonry-css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const MasonryDescription = () => {
  const BreakpointColumnsObj = { default: 4, 1199: 3, 700: 2, 500: 1 };
  return (
    <Col sm="12">
      <Card>
        <CommonCardHeader title={MasonryDescriptionTitle} />
        <CardBody>
          <Gallery withCaption>
            <Row
              tag={Masonry}
              breakpointCols={BreakpointColumnsObj}
              className="my-gallery grid gallery-with-description mb-0"
              columnClassName="col-xl-3 col-sm-6 grid-item"
            >
              {dynamicNumber(15).map((item, i) => (
                <figure key={i} className="m-0" itemProp="caption description">
                  <Item
                    original={`${ImagePath}/masonry/${item}.jpg`}
                    thumbnail={`${ImagePath}/${item}`}
                    width="700"
                    height="750"
                    caption={descriptionGallery2}
                  >
                    {({ ref, open }) => (
                      <Link href={Href} onClick={open}>
                        <Image
                          className="img-thumbnail border border-bottom-0 p-2 rounded-0 rounded-top-1 gallery-img-size"
                          ref={ref as unknown as React.MutableRefObject<HTMLImageElement>}
                          src={`${ImagePath}/masonry/${item}.jpg`}
                          alt="Image_description"
                          width={100}
                          height={100}
                          unoptimized
                        />
                        <div className="caption border-top-0 p-2">
                          <h4 className="mt-0">{PortfolioTitle}</h4>
                          <p>{descriptionGallery2}</p>
                        </div>
                      </Link>
                    )}
                  </Item>
                </figure>
              ))}
            </Row>
          </Gallery>
        </CardBody>
      </Card>
    </Col>
  );
};

export default MasonryDescription;
