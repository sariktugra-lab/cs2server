export type ContentType =
  | "guide"
  | "video"
  | "article"
  | "map-analysis"
  | "smoke"
  | "flash"
  | "aim"
  | "position";

export type CategoryId =
  | "general"
  | "mirage"
  | "dust2"
  | "inferno"
  | "nuke"
  | "ancient"
  | "anubis";

export type Level = "beginner" | "intermediate" | "advanced" | "pro";

export type BlockKind = "h" | "p" | "tip" | "step";

export interface ContentBlock {
  kind: BlockKind;
  text: string;
}

export interface AcademyContent {
  id: string;
  slug: string;
  type: ContentType;
  category: CategoryId;
  level: Level;
  title: string;
  excerpt: string;
  author: string;
  thumbnail: string; // gradient classes
  tags: string[];
  body: ContentBlock[];
  /** Video length in minutes (video type); reading time derived otherwise. */
  durationMin?: number;
  views: number;
  createdAt: number;
  published: boolean;
  custom?: boolean; // added via admin panel (client-only)
}

export interface AcademyComment {
  id: string;
  contentId: string;
  author: string;
  avatarColor: string;
  body: string;
  createdAt: number;
}

export interface ActionResult {
  ok: boolean;
  message: string;
}
