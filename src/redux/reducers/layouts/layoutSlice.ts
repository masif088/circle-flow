import { NotificationItems } from "@/data/layout/Header";
import { SidebarMenuList } from "@/data/layout/SidebarMenuList";
import { LayoutStateProps, MenuItem, SearchItems } from "@/types/layout";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: LayoutStateProps = {
  isSearchBarOpen: false,
  bookMarkClass: false,
  pinedMenu: [],
  sideBarToggle: false,
  bookmarkToggle: "",
  searchClass: false,
  flip: false,
  notificationsData: NotificationItems,
  linkItemsArray: [],
  bookmarkedLinks: [],
};

const LayoutSlice = createSlice({
  name: "layout",
  initialState,
  reducers: {
    setIsSearchBarOpen: (state, action: PayloadAction<boolean>) => {
      state.isSearchBarOpen = action.payload;
    },
    setPinedMenu: (state, action: PayloadAction<string[]>) => {
      state.pinedMenu = action.payload;
    },
    setSidebarToggle: (state, action: PayloadAction<boolean | undefined>) => {
      state.sideBarToggle = typeof action.payload === "boolean" ? action.payload : !state.sideBarToggle;
    },
    setFlip: (state) => {
      state.flip = !state.flip;
    },
    getLinkItemsArray: (state, action: PayloadAction<SearchItems[]>) => {
      state.linkItemsArray = action.payload;
    },
    bookmarkToggle: (state, action: PayloadAction<string>) => {
      state.bookmarkToggle = action.payload;
    },
    setSearchClass: (state, action: PayloadAction<boolean>) => {
      state.searchClass = action.payload;
    },
    removeNotification: (state, action) => {
      state.notificationsData = state.notificationsData.filter((n) => n.id !== action.payload);
    },

    toggleBookmarkInMenu: (state, action: PayloadAction<string>) => {
      const path = action.payload;

      type MatchedItemType = MenuItem & { icon?: string };
      let matchedItem: MatchedItemType | null = null;

      const toggleInMenu = (items: MenuItem[], parentIcon?: string): MatchedItemType | null => {
        for (const item of items) {
          const icon = item.icon || parentIcon;

          if (item.path === path) {
            item.bookmark = !item.bookmark;
            return { ...item, icon };
          }

          if (item.menu) {
            const result = toggleInMenu(item.menu, icon);
            if (result) return result;
          }

          if (item.Items) {
            const result = toggleInMenu(item.Items, icon);
            if (result) return result;
          }
        }

        return null;
      };

      for (const section of SidebarMenuList) {
        if (section.Items) {
          const result = toggleInMenu(section.Items, section.icon);
          if (result) {
            matchedItem = result;
            break;
          }
        }
      }

      if (!matchedItem) return;

      const existingIndex = state.bookmarkedLinks.findIndex((item) => item.path === matchedItem!.path);

      if (matchedItem.bookmark) {
        if (existingIndex === -1) {
          state.bookmarkedLinks.push(matchedItem);
        }
      } else {
        if (existingIndex !== -1) {
          state.bookmarkedLinks.splice(existingIndex, 1);
        }
      }
    },

    rebuildSearchItems: (state, action: PayloadAction<string>) => {
      const updatedArray: SearchItems[] = [];
      const searchKey = action.payload.toLowerCase();

      const getAllLinks = (item: MenuItem, parentIcon?: string) => {
        const icon = item.icon || parentIcon;
        if (item.menu) {
          item.menu.forEach((child) => getAllLinks(child, icon));
        } else if (item.path) {
          updatedArray.push({
            icon,
            title: item.title,
            url: item.path,
            bookmark: item.bookmark,
          });
        }
      };
      SidebarMenuList.forEach((section) => section.Items?.forEach((item) => getAllLinks(item, item.icon)));
      state.linkItemsArray =
        searchKey === "" ? [] : updatedArray.filter((item) => item.title?.toLowerCase().includes(searchKey));
    },

    initializeBookmarks: (state) => {
      const bookmarkedItems: MenuItem[] = [];
      const traverse = (items: MenuItem[], parentIcon?: string) => {
        for (const item of items) {
          const icon = item.icon || parentIcon;
          if (item.menu) traverse(item.menu, icon);
          if (item.bookmark) {
            bookmarkedItems.push({ ...item, icon });
          }
        }
      };
      SidebarMenuList.forEach((section) => {
        if (section.Items) traverse(section.Items);
      });
      state.bookmarkedLinks = bookmarkedItems;
    },
  },
});

export const {
  setIsSearchBarOpen,
  setPinedMenu,
  toggleBookmarkInMenu,
  rebuildSearchItems,
  getLinkItemsArray,
  removeNotification,
  setFlip,
  setSidebarToggle,
  bookmarkToggle,
  setSearchClass,
  initializeBookmarks,
} = LayoutSlice.actions;
export default LayoutSlice.reducer;
