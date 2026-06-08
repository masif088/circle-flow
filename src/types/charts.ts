import { ApexOptions } from "apexcharts";
import type { ChartWrapperOptions, GoogleChartWrapperChartType } from "react-google-charts";

export interface ApexCommonChartProps {
  title: string;
  bodyClass?: string;
  data: ApexOptions;
  colClass?: string;
  divClass?: string;
  height?:number
  id?: string;
}

export interface GoogleCommonChartProps {
  title: string;
  bodyClass?: string;
  colClass?: string;
  divClass?: string;
  height?: number;
  data: {
    width: string | number;
    height: string | number;
    chartType: GoogleChartWrapperChartType;
    data: ChartWrapperOptions["data"];
    options?: ChartWrapperOptions["options"];
  };
}
