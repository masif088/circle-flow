import { WidgetItemsType } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";

export function WidgetCommonOption(data: WidgetItemsType["chartData"]): ApexOptions {
  return {
    series: [
      {
        data: data.widgetYseries,
      },
    ],
    chart: {
      width: 120,
      height: 120,
      type: "line",
      toolbar: { show: false },
      offsetY: 10,
      dropShadow: {
        enabled: true,
        top: 6,
        blur: 6,
        color: data.dropshadowColor,
        opacity: 0.3,
      },
    },
    grid: { show: false },
    colors: data.color,
    stroke: { width: 2, curve: "smooth" },
    labels: data.label,
    markers: { size: 0 },
    xaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { show: false },
      tooltip: { enabled: false },
    },
    yaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { show: false },
    },
    legend: { show: false },
    tooltip: { enabled: false },
    responsive: [
      {
        breakpoint: 1790,
        options: { chart: { width: 100, height: 100 } },
      },
      {
        breakpoint: 1661,
        options: { chart: { width: "100%", height: 100 } },
      },
    ],
  };
}
