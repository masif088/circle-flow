import { FileCategory, FileManagerGridDataType, PricingPlan } from "@/types/fileManager";

export const fileCategories: FileCategory[] = [
  {
    id: "folder-files-tab",
    icon: "folder-structure",
    name: "Folders",
    count: 124,
    size: "45 MB",
  },
  {
    id: "document-files-tab",
    icon: "doc-file",
    name: "Documents",
    count: 23,
    size: "34 MB",
  },
  {
    id: "images-files-tab",
    icon: "image-file",
    name: "Images",
    count: 34,
    size: "78 MB",
  },
  {
    id: "pdf-files-tab",
    icon: "pdf-file",
    name: "PDF",
    count: 10,
    size: "56 MB",
  },
  {
    id: "xml-files-tab",
    icon: "xml-file",
    name: "XML",
    count: 18,
    size: "23 MB",
  },
  {
    id: "sql-files-tab",
    icon: "sql-file",
    name: "SQL",
    count: 20,
    size: "45 MB",
  },
  {
    id: "audio-files-tab",
    icon: "sql-file",
    name: "Audio",
    count: 23,
    size: "56 MB",
  },
  {
    id: "video-files-tab",
    icon: "sql-file",
    name: "Video",
    count: 2,
    size: "23 MB",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "trial",
    title: "Trial Version",
    price: "FREE",
    storage: "100 GB Space",
    buttonText: "Selected",
    image: "dashboard/folder.png",
  },
  {
    id: "premium",
    title: "Premium",
    price: "$5/month",
    storage: "250 GB Space",
    buttonText: "Contact Us",
    image: "dashboard/folder1.png",
  },
];

export const FileManagerGridData: FileManagerGridDataType[] = [
  {
    isDirectory: true,
    name: "Test folder",
  },
  {
    isDirectory: false,
    name: "index.html",
  },
  {
    isDirectory: true,
    name: "Folder A",
    child: [
      {
        isDirectory: false,
        name: "FileA1.txt",
      },
      {
        isDirectory: false,
        name: "FileA2.js",
      },
      {
        isDirectory: true,
        name: "Subfolder A",
        child: [
          {
            isDirectory: false,
            name: "FileA3.css",
          },
        ],
      },
    ],
  },
  {
    isDirectory: false,
    name: "index.php",
  },
  {
    isDirectory: false,
    name: "Textfile.txt",
  },
  {
    isDirectory: false,
    name: "Changelog.exe",
  },
  {
    isDirectory: true,
    name: "Folder B",
    child: [
      {
        isDirectory: false,
        name: "Dropdown.php",
      },
    ],
  },
  {
    isDirectory: false,
    name: "Mofi.html",
  },

  {
    isDirectory: false,
    name: "Logo.psd",
  },
  {
    isDirectory: true,
    name: "Images",
    child: [
      {
        isDirectory: false,
        name: "1.png",
      },
      {
        isDirectory: false,
        name: "2.png",
      },
      {
        isDirectory: false,
        name: "3.png",
      },
      {
        isDirectory: false,
        name: "4.png",
      },
      {
        isDirectory: false,
        name: "5.png",
      },
      {
        isDirectory: false,
        name: "6.png",
      },
      {
        isDirectory: false,
        name: "7.png",
      },
      {
        isDirectory: false,
        name: "8.png",
      },
    ],
  },
  {
    isDirectory: true,
    name: "Applications",
    child: [
      {
        isDirectory: false,
        name: "Resign_letter.txt",
      },
      {
        isDirectory: false,
        name: "Offer_letter.txt",
      },
      {
        isDirectory: false,
        name: "Resume.txt",
      },
    ],
  },

  {
    isDirectory: false,
    name: "Project.zip",
  },
  {
    isDirectory: false,
    name: "essay.txt",
  },
  {
    isDirectory: true,
    name: "Start-up",
    child: [
      {
        isDirectory: false,
        name: "algorithms.php",
      },
      {
        isDirectory: false,
        name: "flowchart.rar",
      },
    ],
  },
  {
    isDirectory: false,
    name: "file.unknown",
  },
  {
    isDirectory: false,
    name: "timer.svg",
  },
  {
    isDirectory: true,
    name: "Resumes",
    child: [
      {
        isDirectory: false,
        name: "Jacob_Jones.exe",
      },
      {
        isDirectory: false,
        name: "Jams_Bone.txt",
      },
      {
        isDirectory: false,
        name: "Mili_Pais.txt",
      },
    ],
  },
  {
    isDirectory: true,
    name: "Demo_files",
    child: [
      {
        isDirectory: false,
        name: "C_pro.net",
      },
    ],
  },

  {
    isDirectory: true,
    name: ".net_pra",
    child: [
      {
        isDirectory: false,
        name: "Practical_3.net",
      },
      {
        isDirectory: false,
        name: "Practical_6.net",
      },
    ],
  },
  {
    isDirectory: false,
    name: "audiobook.m4b",
  },
  {
    isDirectory: true,
    name: "Portfolio",
    child: [
      {
        isDirectory: false,
        name: "ux_design.rar",
      },
      {
        isDirectory: false,
        name: "practical.rar",
      },
    ],
  },
  {
    isDirectory: false,
    name: "song.m4v",
  },
  {
    isDirectory: false,
    name: "product_list.xml",
  },
  {
    isDirectory: false,
    name: "birds_sound.aiff",
  },
  {
    isDirectory: true,
    name: "Themes",
    child: [
      {
        isDirectory: false,
        name: "mofi.php",
      },
      {
        isDirectory: false,
        name: "riho.php",
      },
      {
        isDirectory: false,
        name: "koho.php",
      },
    ],
  },
  {
    isDirectory: false,
    name: "presentation.wmv",
  },
  {
    isDirectory: false,
    name: "conference.mp4",
  },
];
