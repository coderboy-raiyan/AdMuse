// Sample rows and placeholder pictures (plan 02). Only lib/data/*.ts may import this folder.
import type { Ad, AdStatus, Chat, Format, Picture, Rendition } from "@/lib/studio/types";

export const sampleUserId = "user_sample";

const sizes: Record<Format, { file: string; width: number; height: number }> = {
  "1:1": { file: "1x1", width: 1080, height: 1080 },
  "4:5": { file: "4x5", width: 1080, height: 1350 },
  "16:9": { file: "16x9", width: 1280, height: 720 },
};

function renditions(art: string, chatId: string, number: number): Record<Format, Rendition> {
  const rendition = (format: Format): Rendition => {
    const { file, width, height } = sizes[format];
    const src = `/samples/${art}-${file}.jpg`;
    const fileName = `admuse-${chatId}-ad-${number}-${file}.jpg`;
    return { src, width, height, downloadUrl: src, fileName };
  };
  return { "1:1": rendition("1:1"), "4:5": rendition("4:5"), "16:9": rendition("16:9") };
}

/** One entry per ad: the artwork's name, or the status of an ad that has no picture yet. */
function ads(chatId: string, round: number, entries: (string | Exclude<AdStatus, "succeeded">)[]): Ad[] {
  return entries.map((entry, index) => {
    const base = { id: `${chatId}-${round}-${index + 1}`, label: `Ad ${index + 1}` };
    if (entry === "queued" || entry === "running" || entry === "failed") {
      return { ...base, status: entry };
    }
    return { ...base, status: "succeeded", images: renditions(entry, chatId, index + 1) };
  });
}

const product = (name: string): Picture => ({
  src: `/samples/product-${name}.jpg`,
  width: 600,
  height: 600,
});

export const sampleChats: Chat[] = [
  {
    id: "perfume",
    title: "Perfume Campaign",
    time: "10:24",
    thumbnail: { src: "/samples/perfume-mint-1x1.jpg", width: 1080, height: 1080 },
    selectedAdId: "perfume-2-1",
    messages: [
      {
        id: "perfume-m1",
        role: "user",
        time: "10:24",
        text: "Create a luxury perfume campaign for our new fragrance.",
        photo: product("perfume"),
      },
      {
        id: "perfume-m2",
        role: "assistant",
        time: "10:24",
        ads: ads("perfume", 1, ["perfume-sage", "perfume-mint"]),
      },
      {
        id: "perfume-m3",
        role: "user",
        time: "10:25",
        text: "Luxurious, modern, minimal. Use soft light, flower elements, and an elegant headline.",
      },
      {
        id: "perfume-m4",
        role: "assistant",
        time: "10:25",
        ads: ads("perfume", 2, ["perfume-mint", "perfume-peach", "perfume-sage"]),
      },
    ],
  },
  {
    id: "sneaker",
    title: "Sneaker Launch",
    time: "Oct 26",
    thumbnail: product("sneaker"),
    selectedAdId: "sneaker-1-1",
    messages: [
      {
        id: "sneaker-m1",
        role: "user",
        time: "Oct 26",
        text: "A fresh launch ad for our new sneaker.",
        photo: product("sneaker"),
      },
      {
        id: "sneaker-m2",
        role: "assistant",
        time: "Oct 26",
        ads: ads("sneaker", 1, ["sneaker", "running", "running"]),
      },
    ],
  },
  {
    id: "headphones",
    title: "Headphone Ad",
    time: "Oct 25",
    thumbnail: product("headphones"),
    selectedAdId: "headphones-1-1",
    messages: [
      {
        id: "headphones-m1",
        role: "user",
        time: "Oct 25",
        text: "Premium headphones, calm and airy.",
        photo: product("headphones"),
      },
      {
        id: "headphones-m2",
        role: "assistant",
        time: "Oct 25",
        ads: ads("headphones", 1, ["queued", "queued", "queued"]),
      },
    ],
  },
  {
    id: "skincare",
    title: "Skincare Product",
    time: "Oct 24",
    thumbnail: { src: "/samples/skincare-1x1.jpg", width: 1080, height: 1080 },
    selectedAdId: "skincare-1-2",
    messages: [
      {
        id: "skincare-m1",
        role: "user",
        time: "Oct 24",
        text: "A clean, soft ad for our skincare cream.",
      },
      {
        id: "skincare-m2",
        role: "assistant",
        time: "Oct 24",
        ads: ads("skincare", 1, ["skincare", "failed"]),
      },
    ],
  },
  {
    id: "coffee",
    title: "Coffee Brand",
    time: "Oct 22",
    thumbnail: product("coffee"),
    selectedAdId: "coffee-1-1",
    messages: [
      {
        id: "coffee-m1",
        role: "user",
        time: "Oct 22",
        text: "Morning ritual ad for our coffee.",
        photo: product("coffee"),
      },
      { id: "coffee-m2", role: "assistant", time: "Oct 22", ads: ads("coffee", 1, ["coffee"]) },
    ],
  },
];
