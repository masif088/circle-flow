export type ApiItem = {
  name: string;
  key: string;
  status: "Active" | "Inactive";
};

export interface ManageApiHeaderType {
  ButtonName?: string;
  setShowList?: (show: boolean) => void;
  showList?: boolean;
}

export interface ApiStatusType {
  name?: string;
}

export interface ManageApiTableDataColumnType {
  apiName: string;
  apiKey: string;
  status: string;
}

export interface AddApiModalProps {
  isOpen: boolean;
  toggle: () => void;
}

export type FormValues = {
  apiName: string;
  apiKey: string;
};
