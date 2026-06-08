import { SkillStatusOption } from "@/data/widgets/Chart";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const SkillStatus = () => {
  const [series, setSeries] = useState(SkillStatusOption.series || [90, 63, 50]);
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const interval = setInterval(() => {
      setSeries((prevSeries) => prevSeries.map(() => Math.floor(Math.random() * 101)));
    }, 2500);

    return () => clearInterval(interval);
  }, [isMounted]);

  if (!isMounted) {
    return <h5>Loading chart...</h5>;
  }

  return (
    <Col xl="6" lg="12" className="box-col-6">
      <Card>
        <CardHeader>
          <h5>Skill Status</h5>
        </CardHeader>
        <CardBody>
          <div className="chart-container skill-chart">
            <div>
              <Chart
                options={SkillStatusOption}
                series={series}
                type="radialBar"
                height={SkillStatusOption.chart?.height || 375}
              />
            </div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default SkillStatus;
