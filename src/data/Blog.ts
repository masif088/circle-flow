import { BlogBox, BlogGrid, BlogList, BlogSingleItems, EditRadios, TypeaheadItem } from "@/types/Blog";

// Blog Box List
export const BlogBoxShadowList: BlogBox[] = [
  { id: 1, icon: "user", text: "William C. Jennings" },
  { id: 2, icon: "thumbs-up", text: "02 Hits" },
  { id: 3, icon: "ui-chat", text: "598 Comments" },
];

export const BlogBoxListData: BlogList[] = [
  {
    id: 1,
    src: "2.jpg",
    date: "02",
    hits: "0 Hits",
    text: "Summer Accessories for 2024",
    description:
      "Accessories your summer look with these must-have pieces. Find this season's best selections, which include stylish hats and sunglasses.",
  },
  {
    id: 2,
    src: "3.jpg",
    date: "03",
    hits: "02 Hits",
    text: "Visit in Europe",
    description:
      "Discover the best-kept secrets in Europe. Discover which places, from charming towns to breathtaking landscapes, ought to be on your vacation itinerary.",
  },
];

//Blog Box Grid
export const BlogBoxGridData: BlogGrid[] = [
  {
    id: 1,
    image: "5.jpg",
    text: "The ideal outfit for occasion, including formal events.",
  },
  {
    id: 2,
    image: "7.jpg",
    text: "Make the transition to fall fashionable with these outfits.",
  },
  {
    id: 3,
    image: "8.jpg",
    text: "Embrace the sophistication of maxi dresses by using our selections.",
  },
  {
    id: 4,
    image: "6.jpg",
    text: "Spring with these beautiful floral dresses. Perfect for any occasion.",
  },
];

// Blog single
export const BlogSingleData: BlogSingleItems[] = [
  {
    id: 1,
    path: "comment.jpg",
    name: "Selena Levy",
    role: "Designer",
    description:
      "To create aesthetically striking photos, one must have a strong grasp of composition and lighting in addition to technical proficiency and creative vision. A professional photographer has to have an excellent eye for detail and be able to tell stories and convey emotions via their images.",
  },
  {
    id: 2,
    path: "9.jpg",
    name: "Yara Bravo",
    role: "UX Designer",
    description:
      "They meticulously plan each shot, considering factors such as lighting, angles, and props to convey the desired message effectively. Commercial photographers are adept at using their technical expertise to highlight the unique features and qualities of their subjects, often manipulating lighting and post-processing techniques to achieve the desired aesthetic.",
  },
  {
    id: 3,
    path: "4.jpg",
    name: "Fox Rios",
    role: "Designer",
    description:
      "In addition to technical expertise and artistic vision, one needs a firm command of composition and lighting to produce visually arresting images. A professional photographer needs to be incredibly detail-oriented and capable of telling narratives and evoking strong feelings through their photos.",
  },
  {
    id: 4,
    path: "12.png",
    name: "Jay Dudley",
    role: "Designer",
    description:
      "They meticulously plan each shot, considering factors such as lighting, angles, and props to convey the desired message effectively. Commercial photographers are adept at using their technical expertise to highlight the unique features and qualities of their subjects, often manipulating lighting and post-processing techniques to achieve the desired aesthetic.",
  },
  {
    id: 5,
    path: "14.png",
    name: "Joe Pena",
    role: "Painter",
    description:
      "Web design is a broad field, thus there are many topics to discuss and factors to take into account. It suggests that the look, layout, overall ambience, content, user experience, and accessibility have all been successfully integrated. To satisfy the timeline and the clients' expectations, hundreds of different yet related jobs must be completed.",
  },
];

export const SingleBlogContent: string[] = [
  "To produce aesthetically striking photos, it entails the deft use of light, composition, and subject matter. Technology breakthroughs have made photography more widely available to the public, enabling people to express their creativity and share their own viewpoints with a global audience.They use meticulous attention to details like colour balance, depth of focus, and framing to produce aesthetically stunning photos that arouse feelings and convey tales.",
  "There are many diverse genres within the area of photography, such as fashion, landscape, portrait, and documentary photography, each needing a unique blend of technical abilities and creative vision. Expert photographers have a thorough grasp of their gear and know how to get the best results by experimenting with different lenses, lighting setups, and post-processing software.",
];

//Add Post
export const DataTypeahead: TypeaheadItem[] = [
  { name: "Lifestyle" },
  { name: "Travel" },
  { name: "Food" },
  { name: "Beauty" },
];

export const PostEditRadios: EditRadios[] = [
  { text: "Text" },
  { id: 1, text: "Image" },
  { id: 2, text: "Audio", check: "checked" },
  { id: 3, text: "Video" },
];
