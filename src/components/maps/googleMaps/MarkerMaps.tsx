import CommonCardHeader from "@/components/shared/CommonCardHeader";
import { MarkerMapTitle } from "@/constants";
import { ContainerStyle, DefaultCenter } from "@/data/Maps";
import { useJsApiLoader } from "@react-google-maps/api";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Card, CardBody, Col } from "reactstrap";

const GoogleMap = dynamic(() => import("@react-google-maps/api").then((mod) => mod.GoogleMap), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const InfoWindow = dynamic(() => import("@react-google-maps/api").then((mod) => mod.InfoWindow), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const MarkerMaps = () => {
  const [location] = useState({
    address: false,
    mapPosition: { lat: 18.5204, lng: 73.8567 },
    markerPosition: { lat: 18.5204, lng: 73.8567 },
  });
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: "Your_API_Key",
  });

  return (
    <Col xl="6">
      <Card>
        <CommonCardHeader title={MarkerMapTitle} />
        <CardBody>
          <div className="map-js-height">
            <div id="gmap-simple" className="map-block">
              {isLoaded ? (
                <GoogleMap mapContainerStyle={ContainerStyle} center={DefaultCenter} zoom={10}>
                  {location.address ? (
                    <InfoWindow
                      position={{ lat: location.markerPosition.lat + 0.0018, lng: location.markerPosition.lng }}
                    >
                      <div>
                        <span className="p-0 m-0">{"Current Location"}</span>
                      </div>
                    </InfoWindow>
                  ) : (
                    ""
                  )}
                </GoogleMap>
              ) : (
                ""
              )}
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};
export default MarkerMaps;
