import { Href, ImagePath, MasonryGalleryTitle } from "@/constants";
import { dynamicNumber } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import Masonry from "react-masonry-css";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Card, CardBody, Col, Row } from "reactstrap";
import CommonCardHeader from "../shared/CommonCardHeader";

const MasonryGallery = () => {
  const BreakpointColumnsObj = { default: 4, 1199: 3, 700: 2, 500: 1 };
  return (
    <Col sm="12" className="box-col-12">
      <Card>
        <CommonCardHeader title={MasonryGalleryTitle} />
        <CardBody className="photoswipe-pb-responsive">
          <Gallery>
            <Row
              tag={Masonry}
              breakpointCols={BreakpointColumnsObj}
              className="my-gallery grid gallery mb-0"
              columnClassName="col-md-3 col-sm-6 grid-item"
            >
              {dynamicNumber(15).map((item, index) => (
                <figure key={index} className="m-0">
                  <Item original={`${ImagePath}/masonry/${item}.jpg`} width="700" height="800">
                    {({ ref, open }) => (
                      <Link href={Href} onClick={open}>
                        <Image
                          className="img-thumbnail mb-4 gallery-img-size"
                          ref={ref as unknown as React.MutableRefObject<HTMLImageElement>}
                          src={`${ImagePath}/masonry/${item}.jpg`}
                          alt="Image_description"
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
    </Col>
  );
};

export default MasonryGallery;
