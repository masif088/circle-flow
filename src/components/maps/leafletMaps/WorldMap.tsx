import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { WorldMapTitle } from "@/constants";
import { WorldMapProps, WorldMapSubheading } from "@/data/Maps";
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

const WorldMap = () => {
  return (
    <Col sm="6">
      <Card>
        <CommonCardHeader title={WorldMapTitle} span={WorldMapSubheading} />
        <CardBody className="map-z-index">
          <MapContainer className="jvector-map-height custom-map" {...WorldMapProps}>
            <TileLayer url="http://{s}.tile.osm.org/{z}/{x}/{y}.png" />
          </MapContainer>
        </CardBody>
      </Card>
    </Col>
  );
};
export default WorldMap;
