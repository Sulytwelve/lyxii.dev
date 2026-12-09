import { defineCollection, z } from 'astro:content';
const schema=z.object({
  docId:z.string(), title:z.string(), summary:z.string(), date:z.string().date(), updated:z.string().date().optional(),
  category:z.string(), tags:z.array(z.string()), readTime:z.string(), draft:z.boolean().optional().default(false),
});
export const collections={
  notes:defineCollection({type:'content',schema}),
  notesZh:defineCollection({type:'content',schema}),
};

