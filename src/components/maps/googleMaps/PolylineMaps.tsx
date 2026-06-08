import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { PolylinesTitle } from "@/constants";
import { ContainerStyle, DefaultCenter } from "@/data/Maps";
import { useJsApiLoader } from "@react-google-maps/api";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";

const GoogleMap = dynamic(() => import("@react-google-maps/api").then((mod) => mod.GoogleMap), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const PolylineMaps = () => {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "Your_API_Key",
  });
  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={PolylinesTitle} />
        <CardBody>
          <div className="map-js-height">
            <div id="gmap-simple" className="map-block">
              {isLoaded ? (
                <GoogleMap mapContainerStyle={ContainerStyle} center={DefaultCenter} zoom={10}></GoogleMap>
              ) : (
                "loading"
              )}
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default PolylineMaps;
