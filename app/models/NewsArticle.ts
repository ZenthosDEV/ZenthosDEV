import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const NewsImageSchema = new Schema(
  {
    url: { type: String, required: true },
    displayUrl: { type: String },
    thumbUrl: { type: String },
    deleteUrl: { type: String },
    alt: { type: String, default: "" },
  },
  { _id: false }
);

const NewsArticleSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, default: "Dev Update", trim: true },
    excerpt: { type: String, default: "", trim: true },
    contentHtml: { type: String, required: true },
    contentJson: { type: Schema.Types.Mixed },
    coverImage: { type: NewsImageSchema, default: undefined },
    gallery: { type: [NewsImageSchema], default: [] },
    published: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date, default: null },
    authorDiscordId: { type: String, required: true },
    authorName: { type: String, required: true },
    authorAvatar: { type: String },
  },
  {
    timestamps: true,
  }
);

NewsArticleSchema.index({ published: 1, publishedAt: -1, createdAt: -1 });

export type NewsArticleDoc = InferSchemaType<typeof NewsArticleSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const NewsArticle: Model<NewsArticleDoc> =
  (mongoose.models.NewsArticle as Model<NewsArticleDoc>) ||
  mongoose.model<NewsArticleDoc>("NewsArticle", NewsArticleSchema);
