export interface SearchTabsPropsType {
  callbackActive: (val: number) => void;
  activeTabValue: number;
}
export interface InformationCommonPropsType {
  item: {
    id?: number;
    url: string;
    title: string;
    detail: string;
    star: number;
    vote: string;
    news: string;
    videoLink: string;
    showStar?: boolean;
  };
}

export interface SearchTabContentProp {
  activeTab: number;
}

export interface PagesSortProp {
  pageClass: string;
}

export interface SuggestedTrackType {
  id: number;
  titleSong: string;
  image: string;
  album: string;
  artist: string;
  releaseDate: string;
  duration: string;
}