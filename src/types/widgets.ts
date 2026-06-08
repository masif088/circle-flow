import { ApexOptions } from "apexcharts";

export interface ChartData {
  color: string[];
  dropshadowColor: string;
  label: string[];
  widgetYseries: number[];
}

export interface GeneralCardType {
  id: number;
  name: string;
  code: string;
  icon: string;
  price: string;
  change: string;
  changeIcon: string;
  widgetClass: string;
  bgClass: string;
  textClass: string;
  chartId: string;
  chartData: ChartData;
}

export interface RadialChartType {
  color: string[];
  dropshadowColor: string;
  radialYseries: number[];
}

export interface AverageCardType {
  id: number;
  title: string;
  value: string;
  change: string;
  changeIcon: string;
  description: string;
  chartId: string;
  chartData: RadialChartType;
}

export interface MetricsCardType {
  id: number;
  icon: string;
  roundClass: string;
  title: string;
  value: number;
  suffix?: string;
  trendIcon: string;
  trendClass: string;
  trendText: string;
}

export interface SocialCardType {
  color: string[];
  dropshadowColor: string;
  radialYseries?: number[];
}

export interface ChartWidget {
  title: string;
  value: string;
  comparisonText: string;
  comparisonValue: string;
  comparisonClass: string;
  options: ApexOptions;
}

export interface ProgressBarProps {
  seriesValue: number;
  title: string;
  subtitle: string;
  color: string;
  backgroundColor?: string;
}