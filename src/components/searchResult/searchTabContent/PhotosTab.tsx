import { Href, ImageAbout, ImagePath, PortfolioTitle } from "@/constants";
import { ImagesList } from "@/data/SearchResult";
import Image from "next/image";
import Link from "next/link";
import { Gallery, Item } from "react-photoswipe-gallery";
import { Col, Row } from "reactstrap";

const PhotosTab = () => {
  return (
    <div>
      <h6 className="mb-2">{ImageAbout}</h6>
      <div className="my-gallery gallery-with-description">
        <Row>
          <Gallery withCaption>
            {ImagesList.map((item, i) => (
              <Col xxl="3" lg="4" sm="6" className="box-col-4" key={i}>
                <Item
                  original={`${ImagePath}/lightgallry/${item}`}
                  caption="Gather and handle user reviews straight from the administrative dashboard to ensure ongoing development."
                  width="850"
                  height="480"
                >
                  {({ ref, open }) => (
                    <Link href={Href} onClick={open}>
                      <Image
                        className="img-thumbnail border-bottom-0 p-2 rounded-0 rounded-top-1 w-100"
                        ref={ref}
                        src={`${ImagePath}/lightgallry/${item}`}
                        alt="Image_description"
                        width={100}
                        height={100}
                        unoptimized
                      />
                      <div className="caption border-top-0 p-2">
                        <h4>{PortfolioTitle}</h4>
                        <p>
                          {
                            "Gather and handle user reviews straight from the administrative dashboard to ensure ongoing development."
                          }
                        </p>
                      </div>
                    </Link>
                  )}
                </Item>
              </Col>
            ))}
          </Gallery>
        </Row>
      </div>
    </div>
  );
};

export default PhotosTab;
