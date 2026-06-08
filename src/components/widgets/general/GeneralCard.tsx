import { GeneralCardList, WidgetCommonOption } from "@/data/widgets/General";
import { GeneralCardType } from "@/types/widgets";
import SvgIcon from "@/utils/SvgIcon";
import dynamic from "next/dynamic";
import { Card, CardBody, Col } from "reactstrap";
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const GeneralCard = () => {
  return (
    <>
      {GeneralCardList.map((currency: GeneralCardType) => (
        <Col key={currency.id} sm="4" xxl="2" className="box-col-4">
          <div className={`currency-widget ${currency.widgetClass} widget-currency`}>
            <div className="d-flex">
              <div className="currency-icon-widget">
                <SvgIcon iconId={currency.icon} />
              </div>
              <div>
                <h6>
                  {currency.name} <span className="f-light">{currency.code}</span>
                </h6>
              </div>
            </div>
            <Card>
              <CardBody className="d-flex">
                <div className="currency-chart-wrap">
                  <Chart
                    options={WidgetCommonOption(currency.chartData)}
                    series={WidgetCommonOption(currency.chartData).series}
                    type="line"
                    width={110}
                    height={120}
                  />
                </div>
                <div className={`${currency.bgClass} text-center`}>
                  <h5 className="mb-0">{currency.price}</h5>
                  <span className={`f-12 f-w-500 ${currency.textClass}`}>
                    <i className="me-1" data-feather={currency.changeIcon}></i>
                    {currency.change}
                  </span>
                </div>
              </CardBody>
            </Card>
          </div>
        </Col>
      ))}
    </>
  );
};

export default GeneralCard;
