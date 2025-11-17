// npm install -g @sanity/cli
//npx sanity login

import "server-only";
import { defineLive }  from "next-sanity";
import{client } from'@/sanity/lib/client'; 
export const { sanityFetch, SanityLive } = defineLive({ client });
