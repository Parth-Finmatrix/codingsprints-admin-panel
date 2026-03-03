export interface CategoryQueryTypes {
  page: number;
  limit: number;
  sortOrder: "asc" | "desc";
  sortBy: string;
  search: string;
}

export interface TechnologiesQueryTypes {
  categorySlug: string;
  page: number;
  limit: number;
  sortOrder: "asc" | "desc";
  sortBy: string;
  search: string;
}

export interface SectionsQueryTypes {
  categorySlug: string;
  technologySlug: string;
  page: number;
  limit: number;
  sortOrder: "asc" | "desc";
  sortBy: string;
  search: string;
}

export interface TopicsQueryTypes {
  categorySlug: string;
  technologySlug: string;
  sectionSlug: string;
  page: number;
  limit: number;
  sortOrder: "asc" | "desc";
  sortBy: string;
  search: string;
}

export interface CategoryDtoTypes {
  _id: string;
  title: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface TechnologyDtoTypes {
  _id: string;
  title: string;
  description: string;
  slug: string;
  type: "tutorial" | "course";
  createdAt: string;
  updatedAt: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
}

export interface TechnologyDtoTypes {
  _id: string;
  title: string;
  description: string;
  slug: string;
  type: "tutorial" | "course";
  createdAt: string;
  updatedAt: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
}

export interface sectionDtoTypes {
  _id: string;
  title: string;
  slug: string;
  technologyId: string;
  technologyTitle: string;
  technologySlug: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
  topicsId: string;
  topicsTitle: string;
  topicsSlug: string;
  topicsTag: string;
  createdAt: string;
  updatedAt: string;
}

export interface TopicDtoTypes {
  _id: string;
  tags: string[];
  title: string;
  slug: string;
  content: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  createdAt: string; // ISO date string
  updatedAt: string;
  sectionId: string;
  sectionTitle: string;
  sectionSlug: string;
  technologyId: string;
  technologyTitle: string;
  technologySlug: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
}

//

// category

export interface CategoryFormValuesType {
  _id: string;
  title: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryAPIResponseType {
  _id: string;
  title: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// technology

export interface TechnologyFormValuesType {
  _id: string;
  title: string;
  slug: string;
  description: string;
  type: "tutorial" | "course";
  categoryId: string;
  createdAt: string;
  updatedAt: string;
}

export interface TechnologyAPIResponseType {
  _id: string;
  title: string;
  slug: string;
  description: string;
  type: "tutorial" | "course";
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
  categoryDescription: string;
  createdAt: string;
  updatedAt: string;
}

// sections

export interface SectionFormValuesType {
  _id: string;
  title: string;
  technologyId: string;
  slug: string;
}

export interface SectionAPIResponseType {
  _id: string;
  title: string;
  slug: string;
  technologyId: string;
  technologyTitle: string;
  technologySlug: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
  topicsId: string;
  topicsTitle: string;
  topicsSlug: string;
  topicsTag: string;
  createdAt: string;
  updatedAt: string;
}

// topics

export type TopicStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface TopicAPIResponseType {
  _id: string;
  tags: string[];
  title: string;
  slug: string;
  content: string;
  status: TopicStatus;
  createdAt: string; // ISO date string
  updatedAt: string;
  sectionId: string;
  sectionTitle: string;
  sectionSlug: string;
  technologyId: string;
  technologyTitle: string;
  technologySlug: string;
  categoryId: string;
  categoryTitle: string;
  categorySlug: string;
}

// export interface SectionWithTopicsResponse {
//   _id: string; // section _id (root)
//   technologyId: string;
//   technologyTitle: string;
//   technologySlug: string;
//   categoryId: string;
//   categoryTitle: string;
//   categorySlug: string;
//   section: SectionApiResponseType;
// }

export interface TutorialOverviewApiResponseType {
  _id: string;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  technology: {
    _id: string;
    title: string;
  };
}
