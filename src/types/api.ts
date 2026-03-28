export interface Tag {
  id: number;
  name: string;
}

export interface Knowledge {
  id: number;
  title: string;
  raw_input: string;
  content: string;
  tags: Tag[];
  author: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface CreateKnowledgeRequest {
  raw_input: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  access?: string;
  refresh?: string;
  user?: {
    id: number;
    username: string;
  };
}
