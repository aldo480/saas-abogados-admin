// Request para crear/actualizar
export interface BlogPostUpsertRequest {
  id?: string; // Si existe, actualiza; si no, crea
  title: string; // max 200 chars
  description: string; // max 500 chars
  slug: string; // URL-friendly, único
  content: string; // HTML string del editor
  displayDate?: string; // ISO date, opcional (default: now)
  ctaText?: string; // opcional (default: "Leer más")
  // websiteConfigId se añade automáticamente en el backend
}

// Response del backend
export interface BlogPostResponse {
  message: string;
  data: {
    id: string;
    title: string;
    description: string;
    slug: string;
    content: string;
    displayDate: string; // ISO date
    ctaText: string;
    websiteConfigId: string;
    createdAt: string;
    updatedAt: string;
  };
}

// Response para lista de posts
export interface BlogPostsResponse {
  message: string;
  data: {
    id: string;
    title: string;
    description: string;
    slug: string;
    content: string;
    displayDate: string;
    ctaText: string;
    websiteConfigId: string;
    createdAt: string;
    updatedAt: string;
  }[];
}
