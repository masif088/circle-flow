export const CardHeaderData = {
  SlidesOnly: {
    title: "Slides Only",
    subTitle: `The <code>active</code> class needs to be added to one of the slides otherwise the carousel will not be visible.<code> d-block</code> and <code>w-100 </code> on carousel images to prevent browser default image alignment.`,
  },
  WithControls: {
    title: "With Controls",
    subTitle: `Use <code>carousel-control-prev</code> & <code> carousel-control-next</code> through previous and next controls. We recommend using <code>&lt;button&gt;</code> elements, but you can also use <code>&lt;a&gt;</code> elements with <code>role="button".</code>`,
  },
  WithIndicators: {
    title: "With Indicators",
    subTitle: `Use <code> carousel-indicators</code> through carousel indicates.`,
  },
  WithCaptions: {
    title: "With Captions",
    subTitle: `Add captions to your slides easily with the<code> carousel-caption</code> element within any <code>carousel-item</code>.`,
  },
  CrossFade: {
    title: "Cross-Fade",
    subTitle: `Add <code>carousel-fade</code> to your carousel to animate slides with a fade transition instead of a slide. Depending on your carousel content.`,
  },
  IndividualInterval: {
    title: "Individual Carousel-Item Interval",
    subTitle: `Add <code>data-bs-interval=""</code> to a<code> carousel-item</code> to change the amount of time to delay between automatically cycling to the next item.`,
  },
  DisableTouchSwiping: {
    title: "Disable Touch Swiping",
    subTitle: `Carousels support swiping left/right on touchscreen devices to move between slides. This can be disabled using the <code>data-bs-touch </code> attribute.`,
  },
  DarkVariant: {
    title: "Dark Variant",
    subTitle: `Add <code> carousel-dark</code> to the <code> carousel</code> for darker controls, indicators, and captions.`,
  },
  VerticalSlider: {
    title: "Vertical Slider",
    subTitle: `Height of image can be set by adding <code>vertical-sweeper </code>& <code>sweeper-h </code>classes and images will be swept vertically.`,
  },
  NestedSwiper: {
    title: "Nested Swiper",
    subTitle: `Height of image can be set by adding <code>nested-horizontal-swiper </code> & <code>sweeper-h </code>classes and images will be swept vertically & horizontally.`,
  },
  MouseWheelVariant: {
    title: "Mouse Wheel Variant",
    subTitle: `Height of image can be set by adding <code>nested-horizontal-swiper </code> & <code>sweeper-h </code>classes and images will be swept vertically & horizontally.`,
  },
  AutoPlayVariant: {
    title: "Auto Play Variant",
    subTitle: `Height of image can be set by adding <code>autoplay-swiper </code>& <code>sweeper-h </code>classes and images will be swept autoplay.`,
  },
  EffectCoverflowSlider: {
    title: "Effect Coverflow",
    subTitle: `Height of image can be set by adding <code>coverflow-slider </code>class and images will be swept 3D way.`,
  },
};

export const SlidesOnlyDataList = [
  { id: 1, image: "slider/11.jpg" },
  { id: 2, image: "slider/9.jpg" },
  { id: 3, image: "slider/6.jpg" },
];

export const WithControlDataList = [
  { id: 4, image: "slider/6.jpg" },
  { id: 5, image: "slider/7.jpg" },
  { id: 6, image: "slider/10.jpg" },
  { id: 7, image: "slider/4.jpg" },
  { id: 8, image: "slider/1.jpg" },
];

export const WithIndicatorDataList = [
  { id: 20, image: "slider/3.jpg" },
  { id: 21, image: "slider/8.jpg" },
  { id: 22, image: "slider/10.jpg" },
];

export const WithCaptionDataList = [
  {
    id: 23,
    image: "slider/9.jpg",
    captionText:
      "You can watch folks you wouldn't have in your house amuse you in your living room thanks to the development of television.",
    captionHeader: "The area in the house that is most comfortable.",
  },
  {
    id: 24,
    image: "slider/1.jpg",
    captionText:
      "Regardless of how big or tiny your home is, think about hiring an interior designer. They give you a calm living atmosphere in addition to decorating your home.",
    captionHeader: "Drawing Room",
  },
  {
    id: 25,
    image: "slider/2.jpg",
    captionText: "If you want to alter your way of life, start with redesigning your house's interior.",
    captionHeader: "House Interior",
  },
];

export const CrossFadeDataList = [
  {
    id: 26,
    image: "slider/1.jpg",
  },
  {
    id: 27,
    image: "slider/11.jpg",
  },
  {
    id: 28,
    image: "slider/7.jpg",
  },
  {
    id: 29,
    image: "slider/10.jpg",
  },
];

export const IndividualIntervalData = [
  {
    image: "slider/5.jpg",
    interval: 1000,
  },
  {
    image: "slider/2.jpg",
    interval: 1500,
  },
  {
    image: "slider/10.jpg",
    interval: 1250,
  },
];

export const DisableTouchDataList = [
  {
    id: 30,
    image: "slider/4.jpg",
  },
  {
    id: 31,
    image: "slider/8.jpg",
  },
  {
    id: 32,
    image: "slider/6.jpg",
  },
];

export const DarkVariantDataList = [
  {
    id: 33,
    image: "slider/1.jpg",
    captionText:
      "If you have been dreaming about bringing your living room together, our designers are here to help. Come see what we can do for your space.",
    captionHeader: "We decorate our homes",
  },
  {
    id: 34,
    image: "slider/3.jpg",
    captionText: "A sofa is the ideal spot to enjoy a movie, nod off, and wake up.",
    captionHeader: "This couch is a great topic of conversation.",
  },
  {
    id: 35,
    image: "slider/6.jpg",
    captionText: "A house you can create with your friends is a great place.",
    captionHeader: "Sometimes all you really need to unwind is a comfortable couch.",
  },
];

export const NestedSwiperData = ["8", "10", "11", "1", "2"];

export const MouseWheelVariantData = ["3", "4", "5", "6", "7", "8", "9", "10", "11"];

export const AutoPlayVariantData = ["11", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
