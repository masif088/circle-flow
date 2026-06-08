import CommonCardWrapper from "@/components/shared/CardWrapper";
import { ImagePath } from "@/constants";
import { CardHeaderData } from "@/data/bonusUi/Scrollable";
import Image from "next/image";
import ScrollBar from "react-perfect-scrollbar";
import { Col } from "reactstrap";

const CustomScrollbar = () => {
  return (
    <Col xl="6">
      <CommonCardWrapper heading={CardHeaderData.CustomScrollbar}>
        <ScrollBar className="vertical-scroll scroll-demo custom-scrollbar default-scroll">
          <h6 className="pb-2">Scrollbar</h6>
          <p>
            I&apos;m quite interested in learning more about <b> custom scrollbars</b> because they are becoming more
            and more common.
          </p>
          <div className="scrollbar-images">
            <Image
              width={718}
              height={476}
              className="img-fluid"
              src={`${ImagePath}/banner/1.jpg`}
              alt="banner"
              unoptimized
            />
          </div>
          <p>
            There are various justifications for customizing a scrollbar. For instance, the default scrollbar can cause
            an app&apos;s user interface to look inconsistent across various operating systems. In this case, having a
            single style is helpful.
          </p>
          <p>
            I never had the opportunity to learn about CSS scrollbar customization, but I have always been interested in
            doing so. I&apos;ll take the chance to learn more about them and share my trip in this essay.
          </p>
          <p>
            One crucial point to remember is that, depending on the design, a scrollbar may operate either{" "}
            <b>horizontally or vertically</b> . Additionally, it might alter when you work on a website that is global
            and operates in both left-to-right and right-to-left orientations.
          </p>
        </ScrollBar>
      </CommonCardWrapper>
    </Col>
  );
};
export default CustomScrollbar;
