import { RadialData } from "@/types/dashboard";
import { ApexOptions } from "apexcharts";

export const RadialCommonOption = (data: RadialData): ApexOptions => {
  return {
    chart: {
      height: 120,
      type: "radialBar",
      dropShadow: {
        enabled: true,
        top: 3,
        left: 0,
        blur: 10,
        color: data.dropshadowColor,
        opacity: 0.35,
      },
    },
    plotOptions: {
      radialBar: {
        hollow: { size: "55%" },
        track: {
          strokeWidth: "55%",
          opacity: 1,
          margin: 5,
        },
        dataLabels: {
          show: true,
          value: {
            color: "var(--body-font-color)",
            fontSize: "14px",
            show: true,
            offsetY: -10,
          },
        },
      },
    },
    colors: data.color,
    stroke: { lineCap: "round" },
    responsive: [
      {
        breakpoint: 1500,
        options: { chart: { height: 100 } },
      },
    ],
  };
};
