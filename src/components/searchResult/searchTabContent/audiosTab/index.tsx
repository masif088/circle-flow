import { AudiosAbout, ImagePath } from "@/constants";
import { AudioBoxList } from "@/data/SearchResult";
import Image from "next/image";
import { Col, Row } from "reactstrap";
import SongCarousel from "./SongCarousel";
import SuggestedTracks from "./SuggestedTracks";
import SvgIcon from "@/utils/SvgIcon";

const AudiosTab = () => {
  return (
    <Row className="g-sm-3 g-4 audio-wrapper">
      <Col xs="12">
        <h6 className="mb-2">{AudiosAbout}</h6>
        <Row className="g-3">
          {AudioBoxList.map((item) => (
            <Col xxl="4" md="6" className="box-col-6" key={item.id}>
              <div className="audio-box">
                <div className="flex-grow-1 common-f-start">
                  <Image className="img-fluid" src={`${ImagePath}/${item.image}`} alt={item.alt} width={100} height={100} unoptimized />
                  <div>
                    <h6>{item.title}</h6>
                    <span className="c-o-light">{item.subtitle}</span>
                  </div>
                </div>
                <div className="flex-shrink-0">{!item.svgIcon ? <i className={item.icon}></i> : <SvgIcon className={item.icon} iconId={item.svgIcon || ""} />}</div>
              </div>
            </Col>
          ))}
        </Row>
      </Col>
      <SongCarousel />
      <SuggestedTracks />
    </Row>
  );
};

export default AudiosTab;
