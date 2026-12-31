export const cloudFolderUrl =
  "https://drive.google.com/drive/folders/1-s9hTeYRNAcVcWf1t-NtN7N6KmZkmXGn";

export type CloudPhoto = {
  id: string;
  title: string;
  original?: string;
  image?: string;
  width: number;
  height: number;
  tilt: number;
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
  },
  {
    id: "1DDhRGhd_5pZrlK2EM6AJn_-uloA4em-F",
    title: "20261007_205346.jpg",
    width: 800,
    height: 600,
    tilt: 1.8,
  },
  {
    id: "1DFOZ4cE3ag5vlVXAOEdU6tkKzlBF4k1V",
    title: "IMG-20260820-WA0069.jpg",
    width: 800,
    height: 1067,
    tilt: -1.4,
  },
  {
    id: "1SatTmyLl5a8uR42BqYsvmmScnuiPJuAv",
    title: "IMG-20260821-WA0027.jpg",
    width: 800,
    height: 600,
    tilt: 2.3,
  },
  {
    id: "1zx_UB6NB2iTktfe8DJByZi9f2fhsh7xc",
    title: "IMG-20260918-WA0059.jpg",
    width: 800,
    height: 1063,
    tilt: 1.1,
  },
  {
    id: "1alSR_GwhVzuN3GkKFhULYgUVCvH65E1D",
    title: "IMG-20260926-WA0040.jpg",
    width: 800,
    height: 1067,
    tilt: -2.4,
  },
  {
    id: "1HaY8xaxwoxTytfydKl7pFuCIxdtYULxH",
    title: "IMG-20261007-WA0028.jpg",
    width: 800,
    height: 600,
    tilt: -0.9,
  },
  {
    id: "1P28acNQd08X0-rephGTNg4RbrLY6KAGh",
    title: "IMG-20261007-WA0036.jpg",
    width: 800,
    height: 600,
    tilt: 1.6,
  },
  {
    id: "15WN4lSGS1MswxNForP0HtwWtgq_wE0JZ",
    title: "IMG-20261031-WA0061.jpg",
    width: 800,
    height: 600,
    tilt: -1.8,
  },
  {
    id: "17qUWxQaxWK_upK7_5ySTjJHTe7gEMwWD",
    title: "IMG-20261031-WA0070.jpg",
    width: 800,
    height: 600,
    tilt: 2.0,
  },
  {
    id: "1mshzlOzFjxFJYJ7GwU5t-J4VgcU0l5Vq",
    title: "IMG-20261101-WA0028.jpg",
    width: 800,
    height: 602,
    tilt: -1.2,
  },
  {
    id: "1aSl0KTgMBylFaiPHKO-rkxpXTr5byE35",
    title: "IMG-20261101-WA0059.jpg",
    width: 800,
    height: 600,
    tilt: 1.4,
  },
  {
    id: "18m7nHmbg4C6Dcoi8QxwUYD1fCMGtB-1s",
    title: "IMG-20261102-WA0023.jpg",
    width: 800,
    height: 600,
    tilt: -2.0,
  },
  {
    id: "17gMqbd8is_NOgSADGLZr70wFQYstvX_Q",
    title: "IMG-20261102-WA0037.jpg",
    width: 800,
    height: 600,
    tilt: 0.9,
  },
  {
    id: "1LnT6ciS94p7zQ6Web4GMSkVqh0lVUzss",
    title: "IMG-20261118-WA0043.jpg",
    width: 800,
    height: 1067,
    tilt: -1.5,
  },
  {
    id: "1ZJPJC4ICMDd2D_udEPbhkWQSoB-hcBV8",
    title: "IMG-20261118-WA0056.jpg",
    width: 800,
    height: 1067,
    tilt: 2.2,
  },
  {
    id: "1Zn9BtJp-mDlw-dEhs8gzDPRxAFeCNZ0U",
    title: "IMG_1363.HEIC",
    width: 800,
    height: 600,
    tilt: -1.3,
  },
  {
    id: "1iEU69tyWJCq7lnV-E9JrYnsduPaUqLDb",
    title: "IMG_1584.HEIC",
    width: 800,
    height: 1067,
    tilt: 1.7,
  },
  {
    id: "1YJLO-bA0Bz_WaC5XYOgHEQio1_0toM5V",
    title: "IMG_2161.HEIC",
    width: 800,
    height: 600,
    tilt: -2.2,
  },
  {
    id: "1Bv0HpsWgKscooGZ66GBbiHAUZ0ZAVJ-v",
    title: "IMG_2182.HEIC",
    width: 800,
    height: 600,
    tilt: 1.2,
  },
  {
    id: "1MGfvWDFWkEt7c-_PwrAV8hWTjfXufDWt",
    title: "IMG_2189.HEIC",
    width: 800,
    height: 1067,
    tilt: -1.0,
  },
  {
    id: "1SCOXMCBZN41EbSXKLhBQ-NvzP-oo-6Pm",
    title: "IMG_3458.HEIC",
    width: 800,
    height: 1067,
    tilt: 2.1,
  },
  {
    id: "1oqvPjFsiAyzxsy58l_wGwikuvocC1AG5",
    title: "IMG_3470.HEIC",
    width: 800,
    height: 1067,
    tilt: -1.9,
  },
  {
    id: "1uvMYrAs9anKAJgRjMQ-VIMT71WR6yYFL",
    title: "IMG_3478.HEIC",
    width: 800,
    height: 1067,
    tilt: 1.5,
  },
  {
    id: "19eBb3-nLj27Lg_JEZKJDVJ3mA5r6yFX4",
    title: "IMG_3484.HEIC",
    width: 800,
    height: 1067,
    tilt: -0.8,
  },
  {
    id: "1q2p8iRDbo3f35fAprmU510O9oW_21rtt",
    title: "IMG_3491.HEIC",
    width: 800,
    height: 1067,
    tilt: 1.9,
  },
  {
    id: "1MCI6D2I4HE-Qghq7HG6xefLhRvirSYdq",
    title: "IMG_3499.HEIC",
    width: 800,
    height: 1067,
    tilt: -2.3,
  },
  {
    id: "1UlTeTMP-uTat48aIJMtYMChL5ILIZhZO",
    title: "IMG_3516.HEIC",
    width: 800,
    height: 600,
    tilt: 1.0,
  },
  {
    id: "1YSY42DAuWBjO5W_ZQf-y5RROC5qGRCSI",
    title: "IMG_3714.HEIC",
    width: 800,
    height: 1067,
    tilt: -1.6,
  },
  {
    id: "1JPuNhxKs_RlC89YXjAh2dx3slAJz5OPO",
    title: "IMG_3721.HEIC",
    width: 800,
    height: 1067,
    tilt: 2.0,
  },
  {
    id: "1zLick2KEngZzLdhnufFZsrQNvQB7RbFi",
    title: "IMG_3733.HEIC",
    width: 800,
    height: 1067,
    tilt: -1.1,
  },
  {
    id: "1aqQXZTGvBIQwxqmur7dRbk4_MD6c1IjO",
    title: "IMG_3740.HEIC",
    width: 800,
    height: 1067,
    tilt: 1.3,
  },
  {
    id: "1Uf9uFCHppCaNyvjQOgo-PsUdwWk3WciO",
    title: "20260430_170355.jpg",
    width: 800,
    height: 1422,
    tilt: -1.8,
  },
  {
    id: "15gYfJzWCrsDjXmqNJAB3zPkMXj0u2Mc9",
    title: "20260430_170358.jpg",
    width: 800,
    height: 1422,
    tilt: 1.6,
  },
  {
    id: "1ACS-mHgxlTwviJaQCPPMWVU2TUR6Ncrt",
    title: "20260904_201554.jpg",
    width: 800,
    height: 1067,
    tilt: -1.4,
  },
  {
    id: "1GG8fHBVxe_9TLTTK1Bt1GeNIoF7x4Dh_",
    title: "20260904_201556.jpg",
    width: 800,
    height: 1067,
    tilt: 1.1,
  },
];
