export const cloudFolderUrl =
  "https://drive.google.com/drive/folders/1-s9hTeYRNAcVcWf1t-NtN7N6KmZkmXGn";

export type CloudPhoto = {
  id: string;
  title: string;
  width: number;
  height: number;
  tilt: number;
  widthClass: string;
  alignClass: string;
};

export function cloudPhotoUrl(id: string, width = 900) {
  return `https://lh3.googleusercontent.com/d/${id}=w${width}`;
}

export function cloudFileUrl(id: string) {
  return `https://drive.google.com/file/d/${id}/view`;
}

export const cloudPhotos: readonly CloudPhoto[] = [
  {
    id: "1lWvWU_SJ7CEiAsZ1ce9DgjJSbULFgUXw",
    title: "20260430_170325.jpg",
    width: 800,
    height: 1422,
    tilt: -2.1,
    widthClass: "w-[94%]",
    alignClass: "mx-auto",
  },
  {
    id: "1DDhRGhd_5pZrlK2EM6AJn_-uloA4em-F",
    title: "20261007_205346.jpg",
    width: 800,
    height: 600,
    tilt: 1.8,
    widthClass: "w-full",
    alignClass: "",
  },
  {
    id: "1DFOZ4cE3ag5vlVXAOEdU6tkKzlBF4k1V",
    title: "IMG-20260820-WA0069.jpg",
    width: 800,
    height: 1067,
    tilt: -1.4,
    widthClass: "w-[92%]",
    alignClass: "ml-auto",
  },
  {
    id: "1SatTmyLl5a8uR42BqYsvmmScnuiPJuAv",
    title: "IMG-20260821-WA0027.jpg",
    width: 800,
    height: 600,
    tilt: 2.3,
    widthClass: "w-[96%]",
    alignClass: "",
  },
  {
    id: "1zx_UB6NB2iTktfe8DJByZi9f2fhsh7xc",
    title: "IMG-20260918-WA0059.jpg",
    width: 800,
    height: 1063,
    tilt: 1.1,
    widthClass: "w-full",
    alignClass: "",
  },
  {
    id: "1alSR_GwhVzuN3GkKFhULYgUVCvH65E1D",
    title: "IMG-20260926-WA0040.jpg",
    width: 800,
    height: 1067,
    tilt: -2.4,
    widthClass: "w-[91%]",
    alignClass: "mx-auto",
  },
  {
    id: "1HaY8xaxwoxTytfydKl7pFuCIxdtYULxH",
    title: "IMG-20261007-WA0028.jpg",
    width: 800,
    height: 600,
    tilt: -0.9,
    widthClass: "w-full",
    alignClass: "",
  },
  {
    id: "1P28acNQd08X0-rephGTNg4RbrLY6KAGh",
    title: "IMG-20261007-WA0036.jpg",
    width: 800,
    height: 600,
    tilt: 1.6,
    widthClass: "w-[95%]",
    alignClass: "ml-auto",
  },
  {
    id: "15WN4lSGS1MswxNForP0HtwWtgq_wE0JZ",
    title: "IMG-20261031-WA0061.jpg",
    width: 800,
    height: 600,
    tilt: -1.8,
    widthClass: "w-[93%]",
    alignClass: "",
  },
  {
    id: "17qUWxQaxWK_upK7_5ySTjJHTe7gEMwWD",
    title: "IMG-20261031-WA0070.jpg",
    width: 800,
    height: 600,
    tilt: 2.0,
    widthClass: "w-full",
    alignClass: "",
  },
  {
    id: "1mshzlOzFjxFJYJ7GwU5t-J4VgcU0l5Vq",
    title: "IMG-20261101-WA0028.jpg",
    width: 800,
    height: 602,
    tilt: -1.2,
    widthClass: "w-[92%]",
    alignClass: "mx-auto",
  },
  {
    id: "1aSl0KTgMBylFaiPHKO-rkxpXTr5byE35",
    title: "IMG-20261101-WA0059.jpg",
    width: 800,
    height: 600,
    tilt: 1.4,
    widthClass: "w-[97%]",
    alignClass: "ml-auto",
  },
];
