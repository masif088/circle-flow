export interface FileCategory {
  id: string;
  icon: string;
  name: string;
  count: number;
  size: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: string;
  storage: string;
  buttonText: string;
  image: string;
}

export interface FileManagerGridChild {
  isDirectory: boolean;
  name: string;
  child?: FileManagerGridChild[];
}

export interface FileManagerGridDataType {
  isDirectory: boolean;
  name: string;
  child?: FileManagerGridChild[];
}

export interface FileManagerPropType {
  setSelectedData?: React.Dispatch<React.SetStateAction<FileManagerGridDataType[]>>;
  setHistory?: React.Dispatch<React.SetStateAction<string[]>>;
  selectedData?: FileManagerGridDataType[];
  history?: string[];
  path?: string;
  setForwardPaths?: React.Dispatch<React.SetStateAction<string[]>>;
  forwardPaths?: string[][];
  backward?: () => void;
  forward?: () => void;
  goHome?: () => void;
  isLoading?: boolean;
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
  setFileTree?: React.Dispatch<React.SetStateAction<FileManagerGridDataType[]>>;
  setIsEmpty?: React.Dispatch<React.SetStateAction<boolean | undefined>>;
  isEmpty?: boolean;
  selectedIndex?: number | undefined;
  setSelectedIndex?: React.Dispatch<React.SetStateAction<number | undefined>>;
  onContainerClick?: () => void;
}

export type FileNode = {
  isDirectory: boolean;
  name: string;
  child?: FileNode[];
};

export interface FileItem {
  id?: string;
  name?: string;
  type?: "file" | "folder";
  children?: FileItem[];
}
