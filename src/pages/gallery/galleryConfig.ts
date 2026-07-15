export type GalleryFolderKey =
  | "fasting-prayer"
  | "monthly-prayer"
  | "north-india-ministries"
  | "church-planting"
  | "youth-ministry"
  | "sunday-service"
  | "christmas-event";

export interface GalleryFolder {
  key: GalleryFolderKey;
  title: string;
  subtitle: string;
  cover: string;
}

export const galleryFolders: GalleryFolder[] = [
  {
    key: "fasting-prayer",
    title: "Fasting Prayer",
    subtitle: "Monthly Prayer",
    cover: "/images/gallery-1.jpg",
  },
  {
    key: "monthly-prayer",
    title: "Monthly Prayer",
    subtitle: "Monthly Prayer",
    cover: "/images/gallery-2.jpg",
  },
  {
    key: "north-india-ministries",
    title: "North India Ministries",
    subtitle: "Year-round missions",
    cover: "/images/gallery-2.jpg",
  },
  {
    key: "church-planting",
    title: "Church Planting",
    subtitle: "Ongoing",
    cover: "/images/gallery-3.jpg",
  },
  {
    key: "youth-ministry",
    title: "Youth Ministry",
    subtitle: "Every Saturday · 4:00 PM",
    cover: "/images/gallery-4.jpg",
  },
  {
    key: "sunday-service",
    title: "Sunday Service",
    subtitle: "Every Sunday",
    cover: "/images/gallery-5.jpg",
  },
  {
    key: "christmas-event",
    title: "Christmas Event",
    subtitle: "Christmas Celebration 2025",
    cover: "/images/gallery-1.jpg",
  },
];
