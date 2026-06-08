import { Href, ImagePath } from "@/constants";
import { ProductListTableProduct } from "@/types/products";
import { SuggestedTrackType } from "@/types/searchResult";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { UncontrolledTooltip } from "reactstrap";

export const NavList = [
  {
    id: 1,
    icon: <i className="icon-target"></i>,
    title: "All",
  },
  {
    id: 2,
    icon: <i className="icon-image"></i>,
    title: "Images",
  },
  {
    id: 3,
    icon: <i className="icon-video-clapper"></i>,
    title: "Videos",
  },
  {
    id: 4,
    icon: <i className="icon-map-alt"></i>,
    title: "Audios",
  },
  {
    id: 5,
    icon: <i className="icon-settings"></i>,
    title: "Settings",
  },
];

export const SearchTabList = [
  {
    id: 1,
    title: "PixelStrap - Portfolio | ThemeForest",
    url: "https://themeforest.net/user/pixelstrap/portfolio/",
    detail:
      "2020's Best Selling Creative WP Themes. The #1 Source of Premium WP Themes! ThemeForest 45,000+ WP Themes & Website Templates From $2. Check it Out!",
    star: 3,
    vote: "200 votes",
    news: "Theme",
    videoLink: "https://www.youtube.com/embed/CJnfAXlBRTE",
  },
  {
    id: 2,
    title: "Yuri- HTML, React, Angular,Django,Vue & Next Js Admin ..",
    url: "PixelStrap - Portfolio | ThemeForestthemeforest.net user",
    detail:
      "the #1 marketplace for premium website templates, including themes for wordpress, magento, drupal, joomla, and more. create a website, fast.",
    star: 3,
    vote: "400 votes",
    news: "Theme",
    videoLink: "https://www.youtube.com/embed/wpmHZspl4EM",
  },
  {
    id: 3,
    title: "Pixelstrap Flutter Full App from ThemeForest",
    url: "https://themeforest.net/user/pixelstrap/portfolio",
    detail: "Pixel presents its offerings for IELTS, TOEFL, GRE, GMAT, and SAT coaching in India.",
    star: 3,
    vote: "350 votes",
    news: "Theme",
    videoLink: "https://www.youtube.com/embed/-L4gEk7cOfk",
    showStar: true,
  },
  {
    id: 4,
    title: "Pixelstrap Admin Theme from ThemeForest",
    url: "https://themeforest.net/user/pixelstrap/portfolio",
    detail: "The IELTS, TOEFL, GRE, GMAT, and SAT coaching services offered in India are presented by pixel.",
    star: 3,
    vote: "266 votes",
    news: "Theme",
    videoLink: "https://www.youtube.com/embed/CJnfAXlBRTE",
    showStar: true,
  },
  {
    id: 5,
    title: "Riho &hyphen; React Nextjs Admin &amp; Dashboard Template",
    url: "https://themeforest.net/user/pixelstrap/portfolio",
    detail:
      "Riho Admin is a full featured, multipurpose, premium Nextjs admin template built with Nextjs &amp; Bootstrap 5 Framework.",
    star: 3,
    vote: "450 votes",
    news: "Theme",
    videoLink: "https://www.youtube.com/embed/CJnfAXlBRTE",
    showStar: true,
  },
];

export const AudioList = [
  {
    id: 1,
    image: "search/1.jpg",
    title: "Hip Hop",
    subtitle: "Beats from the city",
  },
  {
    id: 2,
    image: "search/4.jpg",
    title: "Lofi Hip Hop",
    subtitle: "Relaxing music",
  },
];

export const ImagesList = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "011.jpg", "010.jpg", "08.jpg"];

export const AudioBoxList = [
  {
    id: 1,
    image: "search/6.png",
    alt: "song profile1",
    title: "Ocean Waves",
    subtitle: "inspiration in the soothing sounds of the sea",
    icon: "fa fa-circle-play",
  },
  {
    id: 2,
    image: "search/2.png",
    alt: "song profile2",
    title: "Electrical Dreams",
    subtitle: "a lively electronic song with appealing synth lines",
    icon: "fa fa-circle-play",
  },
  {
    id: 3,
    image: "search/3.png",
    alt: "song profile3",
    title: "Midnight Beat",
    subtitle: "Jazz composition perfect for listening late at night",
    icon: "fa fa-circle-play",
  },
  {
    id: 4,
    image: "search/1.png",
    alt: "song profile4",
    title: "Whispering Winds",
    subtitle: "Practicing meditation and relaxation techniques",
    icon: "fa fa-compact-disc fa-spin",
    svgIcon:'compact-disc'
  },
  {
    id: 5,
    image: "search/4.png",
    alt: "song profile5",
    title: "Ancient Echoes",
    subtitle: "Combining ambient sounds and classical instruments",
    icon: "fa fa-circle-play",
  },
  {
    id: 6,
    image: "search/5.png",
    alt: "song profile6",
    title: "Pulse in Rhythm",
    subtitle: "A dancing with lots of intensity and driving beats",
    icon: "fa fa-circle-play",
  },
];

export const SongsList = [
  {
    id: 1,
    image: "search/1.jpg",
    title: "Hip Hop",
    subtitle: "Beats from the city",
    icon: "fa fa-circle-play",
  },
  {
    id: 2,
    image: "search/2.jpg",
    title: "Horror",
    subtitle: "Stories from the shadows",
    icon: "fa fa-circle-pause",
    svgIcon: "circle-pause",
  },
  {
    id: 3,
    image: "search/3.jpg",
    title: "Jazz",
    subtitle: "Mellow & seductive music",
    icon: "fa fa-circle-play",
  },
  {
    id: 4,
    image: "search/4.jpg",
    title: "Lofi Hip Hop",
    subtitle: "Relaxing music",
    icon: "fa fa-circle-play",
  },
  {
    id: 5,
    image: "search/5.jpg",
    title: "Pop",
    subtitle: "Adorable & positive songs",
    icon: "fa fa-circle-play",
  },
  {
    id: 6,
    image: "search/6.jpg",
    title: "Romantic",
    subtitle: "Heartfelt melodies",
    icon: "fa fa-circle-play",
  },
];

export const SuggestedTracksList: SuggestedTrackType[] = [
  {
    id: 1,
    titleSong: "Celestial Dreams",
    image: "search/audio-1.png",
    album: "Dream G",
    artist: "Starlight Sym",
    releaseDate: "14 Jan,2023",
    duration: "3:10",
  },
  {
    id: 2,
    titleSong: "Festival Fever",
    image: "search/audio-2.png",
    album: "Orange",
    artist: "Party Anthem",
    releaseDate: "02 Aug,2024",
    duration: "4:12",
  },
  {
    id: 3,
    titleSong: "Galactic Voyage",
    image: "search/audio-3.png",
    album: "Macro",
    artist: "Space Odyssey",
    releaseDate: "12 Sep,2024",
    duration: "6:35",
  },
  {
    id: 4,
    titleSong: "Mystic Forest",
    image: "search/audio-4.png",
    album: "DS Cartoon",
    artist: "Enchanted Flutes",
    releaseDate: "25 Nov,2020",
    duration: "2:55",
  },
  {
    id: 5,
    titleSong: "Ocean Waves",
    image: "search/audio-5.png",
    album: "See Margon",
    artist: "Calm Seas",
    releaseDate: "09 Nov,2019",
    duration: "3:25",
  },
];

export const SuggestedTracksName: React.FC<ProductListTableProduct> = ({ images, name }) => {
  return (
    <div className="common-f-start gap-2">
      <div>
        <Image
          className="img-fluid rounded-1"
          src={`${ImagePath}/${images}`}
          alt={images || "songImage"}
          width={60}
          height={120}
          unoptimized
        />
        <i className="fa fa-circle-play"></i>
      </div>
      <span>{name}</span>
    </div>
  );
};

export const SuggestedTracksAction = () => {
  return (
    <div className="common-align">
      <a href={Href} id="playlist">
        <i className="fa fa-plus"></i>
      </a>
      <UncontrolledTooltip target={"playlist"}>Add to Playlist</UncontrolledTooltip>
      <a href={Href} id="favorite">
        <i className="fa fa-heart"></i>
      </a>
      <UncontrolledTooltip target={"favorite"}>Add to Favorite</UncontrolledTooltip>
    </div>
  );
};

export const SuggestedTracksColumns: TableColumn<SuggestedTrackType>[] = [
  {
    name: "Title Song",
    selector: (row: SuggestedTrackType) => `${row.titleSong}`,
    cell: (row) => <SuggestedTracksName images={row.image} name={row.titleSong} />,
    sortable: true,
    grow: 3,
  },
  {
    name: "Album",
    selector: (row: SuggestedTrackType) => `${row.album}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Artist",
    selector: (row: SuggestedTrackType) => `${row.artist}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Release Date",
    selector: (row: SuggestedTrackType) => `${row.releaseDate}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Duration",
    selector: (row: SuggestedTrackType) => `${row.duration}`,
    sortable: true,
    grow: 2,
  },
  {
    name: "Download",
    cell: () => <i className="fa fa-download"></i>,
  },
  {
    name: "",
    cell: () => <SuggestedTracksAction />,
  },
];

export const Languages = ["English", "French", "Gujarati", "Hindi", "Japanese", "Marathi", "Russian"];

export const Regions = [
  "South-Central Asia",
  "Balkan Peninsula",
  "Southern Europe",
  "Eastern Europe",
  "West Africa",
  "Eastern Africa",
  "Central America",
  "Northern Europe",
];

export const FileTypes = [
  "JPEG",
  "PNG",
  "SVG",
  "AVIF",
  "GIF",
  "WebP",
  "DOC / DOCX",
  "PPT / PPTX",
  "CSV",
  "EPUB",
  "MP3",
  "WAV",
  "WMA",
  "MIDI",
  "M4A",
  "3GP",
  "MOV",
  "ZIP",
  "RAR",
  "ISO",
  "CAB",
  "TAR",
];

export const LastUpdates = [
  "Today",
  "Yesterday",
  "Last 24 Hours",
  "Last 7 Days",
  "Last 30 Days",
  "Last 6 Months",
  "Upto a week ago",
  "Upto a month ago",
  "Upto a year ago",
  "Last 5 Years",
];

export const Licenses = [
  "Free to use for personal use",
  "GNU - General public license",
  "Public domain",
  "Free to use or share, even commercially",
  "Creative commons - Attribution-noncommercial-sharealike",
  "Free to use or share",
  "Not filter by license",
  "Free to use with a link back",
  "Free to use for non-commercial purposes",
  "Free to use for educational purposes",
];
