import { RibbonSideDataType } from "@/types/bonusUi";

export const CardHeaderData = {
  LeftSideRibbons: {
    title: "Variations Of Left Ribbons",
    subTitle: `Use class of <code>ribbon-*</code>[ribbon-space-bottom/ribbon-clip/ribbon-vertical-left/ribbon-bookmark/ribbon-clip-bottom/ribbon-vertical-left] through create ribbons and all ribbon colors are available.<code>[ribbon-*] </code>`,
  },
  RightSideRibbon: {
    title: "Variations Of Right Ribbons",
    subTitle: `Use class of <code>ribbon-*</code>[ribbon-right/ribbon-clip-right/ribbon-vertical-right/ribbon-bookmark/ribbon-clip-bottom-right/ribbon-vertical-right] through create ribbons and all ribbon colors are available.<code>[ribbon-*]</code>`,
  },
  AnimatedRibbons: {
    title: "Animated Ribbons",
    subTitle: `Use class of <code>[smooth-animate / vertical-left-animate ] </code>through create ribbons and all ribbon animations are available.`,
  },
};

export const LeftSideData: RibbonSideDataType[] = [
  {
    classMain: "ribbon-wrapper border border-1 alert-light-light",
    ribbonClass: "ribbon ribbon-primary ribbon-space-bottom",
    ribbonText: "SAVE 10%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-space-bottom</b> through create top-start ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper border border-1",
    ribbonClass: "ribbon ribbon-secondary ribbon-clip",
    ribbonText: "SAVE 50%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-clip</b> through create top-start ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-vertical-left-wrapper border border-1 vertical-lp-space alert-light-light",
    ribbonClass: "ribbon ribbon-warning ribbon-vertical-left",
    ribbonText: <i className="icofont icofont-love" />,
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-vertical-left</b> through create top-start ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper border border-1",
    ribbonClass: "ribbon ribbon-info ribbon-bookmark",
    ribbonText: "Cashback 20%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-bookmark</b> through create top-start ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper-bottom border border-1 clip-bp-space alert-light-light",
    ribbonClass: "ribbon ribbon-dark ribbon-clip-bottom",
    ribbonText: "40% OFF",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-clip-bottom</b> through create bottom-start ribbon and common class
        use <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-vertical-left-wrapper border border-1 vertical-lp-space",
    ribbonClass: "ribbon ribbon-bookmark ribbon-vertical-left ribbon-danger",
    ribbonText: <i className="icon-gift" />,
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-vertical-left</b> through create top-start ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
];

export const RightSideData: RibbonSideDataType[] = [
  {
    classMain: "ribbon-wrapper border border-1",
    ribbonClass: "ribbon ribbon-dark ribbon-right",
    ribbonText: "50% OFF",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-right</b> through create top-end ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper-right border border-1 alert-light-light",
    ribbonClass: "ribbon ribbon-primary ribbon-clip-right ribbon-right",
    ribbonText: "SAVE 50%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-right & ribbon-clip-right</b> through create top-end ribbon and common
        class use <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-vertical-right-wrapper border border-1 vertical-rp-space",
    ribbonClass: "ribbon ribbon-bookmark ribbon-vertical-right ribbon-secondary",
    ribbonText: <i className="icon-signal" />,
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-vertical-right & ribbon-bookmark</b> through create top-end ribbon and
        common class use <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper border border-1 alert-light-light",
    ribbonClass: "ribbon ribbon-warning ribbon-bookmark ribbon-right",
    ribbonText: "SAVE 20%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-right & ribbon-bookmark</b> through create top-end ribbon and common
        class use <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-wrapper-bottom border border-1 clip-bp-space",
    ribbonClass: "ribbon ribbon-success ribbon-clip-bottom-right",
    ribbonText: "Cashback 10%",
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-clip-bottom-right</b> through create bottom-end ribbon and common
        class use <b>{"ribbon"}</b>.
      </p>
    ),
  },
  {
    classMain: "ribbon-vertical-right-wrapper border border-1 vertical-rp-space alert-light-light",
    ribbonClass: "ribbon ribbon-danger ribbon-vertical-right",
    ribbonText: <i className="fa fa-taxi" />,
    subText: (
      <p>
        Ribbon designs use the class of <b>ribbon-vertical-right</b> through create top-end ribbon and common class use{" "}
        <b>{"ribbon"}</b>.
      </p>
    ),
  },
];
