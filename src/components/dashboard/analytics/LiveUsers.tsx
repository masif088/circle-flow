import { ImagePath } from "@/constants";
import { WorldMapProps } from "@/data/Maps";
import L, { LatLngTuple } from "leaflet";
import dynamic from "next/dynamic";
import { TrendingUp } from "react-feather";
import { Marker, Tooltip } from "react-leaflet";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
import CommonDropdown from "../ecommerce/CommonDropdown";
const MapContainer = dynamic(() => import("react-leaflet").then((mod) => mod.MapContainer), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const TileLayer = dynamic(() => import("react-leaflet").then((mod) => mod.TileLayer), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

const customIcon = new L.Icon({
  iconUrl: `${ImagePath}/dashboard-10/location.png`,
  iconSize: [50, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -41],
});

const countryMarkers: { name: string; position: LatLngTuple }[] = [
  { name: "Algeria", position: [-14.235, -51.9253] },
  { name: "Chile", position: [35.8617, 104.1954] },
  { name: "United Kingdom", position: [55.3781, 3.436] },
  { name: "Egypt", position: [26.8206, 30.8025] },
  { name: "United States", position: [37.0902, -95.7129] },
  { name: "Botswana", position: [69.8206, 12.8025] },
];

const LiveUsers = () => {
  return (
    <Col xl="4" md="6" className="ord-md-ix">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5>Live Users</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="live-user-wrapper pt-0">
          <div className="user-data">
            <h5>8,630k</h5>
            <span className="font-success">
              <TrendingUp className="me-1 font-success f-w-500" />
              <span className="f-w-500 font-success">+50%&nbsp;</span>
            </span>
          </div>
          <div className="live-user-map">
            <MapContainer id="map" {...WorldMapProps} zoom={1} center={[51.5074, -0.1278]} zoomControl={false} attributionControl={false}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" />
              {countryMarkers.map((country, idx) => (
                <Marker key={idx} position={country.position} icon={customIcon}>
                  <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent={false}>
                    {country.name}
                  </Tooltip>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default LiveUsers;
