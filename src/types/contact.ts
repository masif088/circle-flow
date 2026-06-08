export interface UserProps {
    id: number;
    avatar: string;
    name: string;
    surname: string;
    email: string;
    age: number;
    mobile: string;
}

export interface ContactStateProps {
    personalUsers: UserCallbackUserType[];
    organizationUsers: UserCallbackUserType[];
    data: UserCallbackUserType[];
    tempId: number;
    editRow: Partial<UserCallbackUserType>;
    personalSelectedUser:UserCallbackUserType | undefined;
    organizationSelectedUser:UserCallbackUserType | undefined;
}

export interface LeftContactAsideProps {
    activeTab: number;
    setActiveTab: (tab: number) => void;
    changeTab: (tab: number) => void;
}

export interface AddContactFormProps {
    setModal: (value: boolean) => void;
    toggle: () => void;
}

export interface ContactFormProps {
    name: string;
    surname: string;
    email: string;
    mobile: string;
};

export interface RightContactAsideProp {
    activeTab: number;
}

export interface EmptyDataProp {
    title?: string;
    word?:string;
}

export interface PersonalTabProp {
    historyToggle: () => void;
}

export interface NewContactListProps {
    users: UserCallbackUserType[];
}

export interface UpdateUserFormProps {
    editData: Partial<UserCallbackUserType>;
    userEditCallback: (edit: boolean, usersData: UserUpdateType) => void;
}

export interface ContactDetailsProps {
    userEditCallback: (edit: boolean, usersData: UserUpdateType) => void;
    historyToggle: () => void;
    tabType: "personal" | "organization";
}

export interface EditDeleteLinkProps {
  userEditCallback: (edit: boolean, usersData: UserCallbackUserType) => void;
  selectedUser: UserCallbackUserType;
  tabType: "personal" | "organization";
}

export interface PrintModalProps {
    printModal: boolean;
    selectedUser: UserCallbackUserType;
    toggleCallback: (toggle: boolean) => void;
}

export interface UserCallbackUserType {
  id?: number;
  avatar?: string;
  name?: string;
  surname?: string;
  email?: string;
  gender?: "Male" | "Female" | "Other"; 
  birthday?: {
    day?: number;
    month?: string; 
    year?: number;
  };
  personality?: string;
  city?: string;
  mobile?: string;
  website?: string;
  interest?: string;
  age?:number;
}
export interface UserUpdateType {
    name?: string;
    surname?: string;
    email?: string;
    mobile?: string;
}

export interface HistoryCardProps {
    historyToggle: () => void;
    showHistory: boolean;
}

export interface NavOrganizationProps {
    orgActiveTab: number;
    setOrgActiveTab: (value: number) => void;
}

interface OrganizationTabPaneItems {
    id: number;
    image: string;
    name: string;
    email: string;
    gender: string;
}

export interface OrganizationTabPaneProps {
    user: OrganizationTabPaneItems;
}
