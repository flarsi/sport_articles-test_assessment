export interface Article {
  id: string;
  title: string;
  content: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt?: string;
  deletedAt?: string | null;
}

export type ArticleFormValues = {
  title: string;
  content: string;
  imageUrl?: string | null;
};
