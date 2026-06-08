import React from "react";
import CommonDropdown from "../ecommerce/CommonDropdown";
import Image from "next/image";
import { ImagePath } from "@/constants";
import CountUp from "react-countup";
import { Progress, Card, CardHeader, CardBody, Col, Row } from "reactstrap";
import { TopCountries } from "@/data/dashboard/Social";
import dynamic from "next/dynamic";
import { WorldMapProps } from "@/data/Maps";
import { Marker, Tooltip } from "react-leaflet";
import L, { LatLngTuple } from "leaflet";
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

const TopFollowersCountry = () => {
  return (
    <Col md="5" className="od-xl-8">
      <Card>
        <CardHeader className="card-no-border">
          <div className="header-top">
            <h5 className="m-0">Top Followers By Country</h5>
            <div className="card-header-right-icon">
              <CommonDropdown />
            </div>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <div className="follower-country mt-1">
            <MapContainer
              id="countryMap"
              {...WorldMapProps}
              zoom={1}
              center={[51.5074, -0.1278]}
              zoomControl={false}
              attributionControl={false}
            >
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
          <Row className="top-country gx-lg-5 gy-4">
            {TopCountries.map((country) => (
              <Col sm="6" key={country.id}>
                <div className="common-space">
                  <div>
                    <Image
                      src={`${ImagePath}/dashboard-5/flags/${country.flag}`}
                      className="common-img-size"
                      alt={country.name}
                      width={100}
                      height={100}
                      unoptimized
                    />
                    <p className="mb-0 f-w-500">{country.name}</p>
                  </div>
                  <span className="c-o-light counter">
                    <CountUp end={country.count} />
                  </span>
                </div>
                <div className="progress">
                  <Progress bar color="primary" className="rounded-pill" value={country.progress} />
                </div>
              </Col>
            ))}
          </Row>
        </CardBody>
      </Card>
    </Col>
  );
};

export default TopFollowersCountry;
