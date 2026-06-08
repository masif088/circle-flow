import { Primary, Secondary, Success } from "@/constants";
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  ChartOptions,
  Colors,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  LineElement,
  Colors,
  Title,
  Tooltip,
  Legend,
  BarController,
  BarElement,
  ArcElement,
  RadialLinearScale
);

function hexToRGBA(hex: string, alpha: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export const BarChartData = {
  labels: ["January", "February", "March", "April", "May", "June", "July"],
  datasets: [
    {
      data: [35, 59, 80, 81, 56, 55, 40],
      borderColor: Primary,
      backgroundColor: `${hexToRGBA(Primary, 0.5)}`,
      highlightFill: "rgba(26, 95, 127, 0.6)",
      highlightStroke: Primary,
      borderWidth: 2,
    },
    {
      data: [28, 48, 40, 19, 86, 27, 90],
      borderColor: Secondary,
      backgroundColor: "rgba(205, 205, 205, 0.9)",
      highlightFill: "rgba(221, 112, 49, 0.6)",
      highlightStroke: Secondary,
      borderWidth: 2,
    },
  ],
  plugins: {
    datalabels: {
      display: false,
      color: "white",
    },
  },
};
export const BarChartOptions: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
    },
  },
  animation: {
    duration: 2000,
    easing: "easeOutQuart" as const,
  },
};

export const LineGraphData = {
  labels: ["January", "February", "March", "April", "May", "June", "July"],
  datasets: [
    {
      label: "My First dataset",
      borderColor: Primary,
      backgroundColor: `${hexToRGBA(Primary, 0.3)}`,
      strokeColor: Primary,
      pointColor: Primary,
      pointStrokeColor: "#fff",
      pointHighlightFill: "#fff",
      pointHighlightStroke: "#000",
      data: [10, 59, 80, 81, 56, 55, 40],
      fill: {
        target: "origin",
        above: `${hexToRGBA(Primary, 0.3)}`,
      },
    },
    {
      label: "My Second dataset",
      borderColor: Secondary,
      backgroundColor: `${hexToRGBA(Secondary, 0.3)}`,
      strokeColor: Secondary,
      pointColor: Secondary,
      pointStrokeColor: "#fff",
      pointHighlightFill: "#000",
      pointHighlightStroke: Secondary,
      data: [28, 48, 40, 19, 86, 27, 90],
      fill: {
        target: "origin",
        above: `${hexToRGBA(Secondary, 0.3)}`,
      },
    },
  ],
};

export const LineGraphOptions: ChartOptions<"line"> = {
  scales: {
    x: {
      grid: {
        display: true,
        color: "rgba(0,0,0,.05)",
      },
    },
    y: {
      grid: {
        display: true,
        color: "rgba(0,0,0,.05)",
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
  elements: {
    point: {
      radius: 4,
      borderWidth: 1,
      hoverRadius: 20,
    },
    line: {
      tension: 0.4,
    },
  },
  animation: {
    duration: 2000,
    easing: "easeOutQuart" as const,
  },
};

export const RadarGraphData = {
  labels: ["Ford", "Chevy", "Toyota", "Honda", "Mazda"],
  datasets: [
    {
      label: "My First dataset",
      borderColor: Primary,
      backgroundColor: `${hexToRGBA(Primary, 0.3)}`,
      fillColor: "rgb(26, 95, 127, 0.4)",
      strokeColor: Primary,
      pointColor: Primary,
      pointStrokeColor: Primary,
      pointHighlightFill: Primary,
      pointHighlightStroke: "rgb(26, 95, 127, 0.4)",
      data: [12, 3, 5, 18, 7],
    },
  ],
};

export const RadarOptions: ChartOptions<"radar"> = {
  responsive: true,
  maintainAspectRatio: false,
  elements: {
    line: {
      borderWidth: 2,
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
  animation: {
    duration: 2000,
    easing: "easeOutQuart" as const,
  },
};

export const LineChartData = {
  labels: ["", "10", "20", "30", "40", "50", "60", "70", "80"],
  datasets: [
    {
      backgroundColor: `${hexToRGBA(Success, 0.3)}`,
      borderColor: Success,
      pointColor: "#DCF1D3",
      data: [10, 20, 40, 30, 0, 20, 10, 30, 10],
      fill: {
        target: "origin",
        above: `${hexToRGBA(Success, 0.3)}`,
      },
    },
    {
      borderColor: Secondary,
      backgroundColor: `${hexToRGBA(Secondary, 0.3)}`,
      pointColor: Secondary,
      data: [20, 40, 10, 20, 40, 30, 40, 10, 20],
      fill: {
        target: "origin",
        above: `${hexToRGBA(Secondary, 0.3)}`,
      },
    },
    {
      borderColor: Primary,
      backgroundColor: `${hexToRGBA(Primary, 0.3)}`,
      pointColor: Primary,
      data: [60, 10, 40, 30, 80, 30, 20, 90, 0],
      fill: {
        target: "origin",
        above: `${hexToRGBA(Primary, 0.3)}`,
      },
    },
  ],
};

export const LineChartOption: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false,
    },
  },
  animation: {
    duration: 2000,
    easing: "easeOutQuart" as const,
  },
};

export const DoughnutData = {
  labels: ["Primary", "Secondary", "Success"],
  datasets: [
    {
      data: [350, 50, 100],
      backgroundColor: [Primary, Secondary, "#83BF6E"],
    },
  ],
};
export const DoughnutOption: ChartOptions<"doughnut"> = {
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  animation: {
    duration: 3000,
    easing: "easeOutBounce" as const,
  },
};

export const PolarData = {
  labels: ["Yellow", "Sky", "Black", "Grey", "Dark Grey"],
  datasets: [
    {
      data: [300, 50, 100, 40, 120],
      backgroundColor: [Primary, "#F99B0D", "#83BF6E", "#25C5F7", Secondary],
    },
  ],
};

export const PolarOption: ChartOptions<"polarArea"> = {
  maintainAspectRatio: false,
  scales: {
    r: {
      grid: {
        color: "rgba(233, 233, 233, 0.5)",
        z: 10,
      },
      angleLines: {
        color: "rgba(233, 233, 233, 0.5)",
      },
      ticks: {
        z: 10,
        display: true,
        color: Secondary,
        backdropColor: `${hexToRGBA("#ffffff", 0.5)}`,
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
  animation: {
    duration: 3000,
    easing: "easeOutBounce" as const,
  },
};
