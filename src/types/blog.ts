import type { MicroCMSImage } from "microcms-js-sdk";

export interface Blog {
    id: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    revisedAt: string;
    title: string;
    content: string; // Rich Editor HTML
    eyecatch?: MicroCMSImage;
    category?: {
        id: string;
        name: string;
    };
}
