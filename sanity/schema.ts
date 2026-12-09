// The blog's content model in Sanity. Each post has an English and an Arabic version of its words; the image, author,
// date and address are shared. The Arabic version may be left empty: the Arabic site then shows the English one.
import { defineArrayMember, defineField, defineType } from "sanity";

/** A post's body: headings, paragraphs, lists, links, images, tables and code. */
const body = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    group,
    type: "array",
    of: [
      defineArrayMember({
        type: "block",
        styles: [
          { title: "Normal", value: "normal" },
          { title: "Heading", value: "h2" },
          { title: "Subheading", value: "h3" },
          { title: "Quote", value: "blockquote" },
        ],
      }),
      defineArrayMember({
        type: "image",
        options: { hotspot: true },
        fields: [
          defineField({ name: "alt", title: "Description for screen readers", type: "string" }),
          defineField({ name: "caption", title: "Caption", type: "string" }),
        ],
      }),
      // the first row is shown as the table's header
      defineArrayMember({ type: "table", title: "Table (first row is the header)" }),
      defineArrayMember({
        name: "codeBlock",
        title: "Code",
        type: "object",
        fields: [
          defineField({ name: "language", title: "Language", description: "For example json or python.", type: "string" }),
          defineField({ name: "code", title: "Code", type: "text", rows: 8 }),
        ],
        preview: { select: { title: "language", subtitle: "code" }, prepare: ({ title, subtitle }) => ({ title: `Code${title ? ` (${title})` : ""}`, subtitle }) },
      }),
    ],
  });

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [
    { name: "en", title: "English", default: true },
    { name: "ar", title: "Arabic" },
    { name: "details", title: "Details" },
  ],
  fields: [
    defineField({ name: "title", title: "Title", type: "string", group: "en", validation: (r) => r.required() }),
    defineField({ name: "excerpt", title: "Summary", description: "Shown on the blog list and to search engines.", type: "text", rows: 3, group: "en", validation: (r) => r.required() }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }], options: { layout: "tags" }, group: "en" }),
    body("body", "Article", "en"),

    defineField({ name: "titleAr", title: "Title (Arabic)", type: "string", group: "ar" }),
    defineField({ name: "excerptAr", title: "Summary (Arabic)", type: "text", rows: 3, group: "ar" }),
    defineField({ name: "tagsAr", title: "Tags (Arabic)", type: "array", of: [{ type: "string" }], options: { layout: "tags" }, group: "ar" }),
    body("bodyAr", "Article (Arabic)", "ar"),

    defineField({ name: "slug", title: "Web address", description: "The end of the post's address, e.g. docvqa-results for /blogs/docvqa-results. Click Generate to make it from the title.", type: "slug", options: { source: "title", maxLength: 96 }, group: "details",
      validation: (r) => r.required().custom((v) => !v?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.current) || "Use only lowercase letters, numbers and hyphens (no slashes or spaces), e.g. docvqa-results.") }),
    defineField({ name: "publishedAt", title: "Publish date", type: "datetime", group: "details", validation: (r) => r.required() }),
    defineField({ name: "author", title: "Author", type: "string", group: "details", validation: (r) => r.required() }),
    defineField({ name: "image", title: "Cover image", type: "image", options: { hotspot: true }, group: "details", validation: (r) => r.required() }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "author", media: "image" } },
});

export const schemaTypes = [post];
