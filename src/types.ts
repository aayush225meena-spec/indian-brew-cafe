/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CoffeeCard {
  id: string;
  name: string;
  description: string;
  image: string;
  secondaryImage?: string;
  rating: number;
  tags: string[];
  splashColor: string; // Tailwind glow classes
  badge?: string;
}

export interface CakeCard {
  id: string;
  name: string;
  description: string;
  image: string;
  secondaryImage?: string;
  rating: number;
  tags: string[];
  highlight?: string;
}

export interface MenuItem {
  name: string;
  description: string;
  isPopular?: boolean;
  isNew?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  review: string;
  rating: number;
  avatar: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
  colspan?: string;
  rowspan?: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // name matching Lucide icon lookup map
}
