import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { AustraliaMapTitle } from "@/constants";
import { AustraliaMapProps, AustraliaMapSubHeading } from "@/data/Maps";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";

const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const AustraliaMap = () => {
  return (
    <Col sm="6">
      <Card>
        <CommonCardHeader title={AustraliaMapTitle} span={AustraliaMapSubHeading} />
        <CardBody className="map-z-index">
          <MapContainer className="jvector-map-height custom-map" {...AustraliaMapProps}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          </MapContainer>
        </CardBody>
      </Card>
    </Col>
  );
};
export default AustraliaMap;
