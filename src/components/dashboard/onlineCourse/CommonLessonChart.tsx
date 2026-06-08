import { ApexOptions } from "apexcharts";

export function lessonCommonOption(data: { color: string[]; lessonYseries: number[] }): ApexOptions {
  return {
    series: data.lessonYseries,
    chart: {
      type: "donut",
      height: 80,
      sparkline: { enabled: true },
    },
    colors: data.color,
    legend: {
      show: false,
    },
    stroke: {
      width: 1,
      colors: ["var(--white)"],
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      enabled: false,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            value: {
              fontSize: "11px",
              fontFamily: "Rubik, sans-serif",
              fontWeight: 400,
              color: "var(--chart-text-color)",
              offsetY: -12,
              formatter: function (val: string) {
                return val;
              },
            },
            total: {
              show: true,
              label: "Total",
              fontSize: "11px",
              fontFamily: "Rubik, sans-serif",
            },
          },
        },
      },
    },
    states: {
      hover: { filter: { type: "none" } },
      active: {
        allowMultipleDataPointsSelection: false,
        filter: { type: "none" },
      },
    },
  };
}
