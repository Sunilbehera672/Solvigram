import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const convertFileToUrl = (file: File) => URL.createObjectURL(file);

export function getRelativeTime(dateString: string): string {
  const now = new Date();
  const past = new Date(dateString);
  const secondsAgo = Math.floor((now.getTime() - past.getTime()) / 1000);

  const thresholds: Record<string, number> = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1,
  };

  for (const [unit, secondsInUnit] of Object.entries(thresholds)) {
    const value = Math.floor(secondsAgo / secondsInUnit);
    if (value >= 1) {
      return `${value} ${unit}${value > 1 ? "s" : ""} ago`;
    }
  }

  return "just now";
}

export const checkIsLiked = (likeList: string[], userId: string) => {
  return likeList?.includes(userId);
};