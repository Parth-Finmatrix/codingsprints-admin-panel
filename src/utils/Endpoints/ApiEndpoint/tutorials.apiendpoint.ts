import {
  CategoryQueryTypes,
  SectionsQueryTypes,
  TechnologiesQueryTypes,
  TopicsQueryTypes,
} from "@/utils/types/tutorials.Types";

export const tutorialsApiEndpoint = {
  // categories API Endpoint
  createCategories: "/tutorials/categories",
  getSingleCategories: (slug: string) => `/tutorials/categories/${slug}`,
  getAllCategories: ({
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  }: CategoryQueryTypes) =>
    `/tutorials/categories?page=${page}&limit=${limit}&search=${search}&sortBy=${sortBy}&sortOrder=${sortOrder}`,
  getAllCategoriesWithoutPage: `/tutorials/categories`,
  updateCategories: (slug: string) => `/tutorials/categories/${slug}`,
  deleteCategories: (slug: string) => `/tutorials/categories/${slug}`,

  //technologies API EndPoint
  createTechnologies: `/tutorials/technologies`,
  getSingleTechnologies: (slug: string) => `/tutorials/technologies/${slug}`,
  getAllTechnologies: ({
    categorySlug,
    page,
    limit,
    sortOrder,
    sortBy,
    search,
  }: TechnologiesQueryTypes) =>
    `/tutorials/technologies?categorySlug=${categorySlug}&page=${page}&limit=${limit}&sortOrder=${sortOrder}&sortBy=${sortBy}&search=${search}`,
  getAllTechnologiesWithoutPage: `/tutorials/technologies`,
  updateTechnologies: (slug: string) => `/tutorials/technologies/${slug}`,
  deleteTechnologies: (slug: string) => `/tutorials/technologies/${slug}`,

  //sections API Endpoint
  createSections: `/tutorials/sections`,
  getSingleSections: (slug: string) => `/tutorials/sections/${slug}`,
  getAllSections: ({
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    categorySlug,
    technologySlug,
  }: SectionsQueryTypes) =>
    `/tutorials/sections?categorySlug=${categorySlug}&technologySlug=${technologySlug}&page=${page}&limit=${limit}&sortOrder=${sortOrder}&sortBy=${sortBy}&search=${search}`,
  getAllSectionsWithoutPage: `/tutorials/sections`,
  updateSections: (slug: string) => `/tutorials/sections/${slug}`,
  deleteSections: (slug: string) => `/tutorials/sections/${slug}`,

  //topic API Endpoint
  createTopics: `/tutorials/topics`,
  getSingleTopics: (slug: string) => `/tutorials/topics/${slug}`,
  getAllTopics: ({
    categorySlug,
    sectionSlug,
    technologySlug,
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  }: TopicsQueryTypes) =>
    `/tutorials/topics?categorySlug=${categorySlug}&technologySlug=${technologySlug}&sectionSlug=${sectionSlug}&page=${page}&limit=${limit}&sortOrder=${sortOrder}&sortBy=${sortBy}&search=${search}`,
  getAllTopicsWithoutPage: `/tutorials/sections`,
  updateTopics: (slug: string) => `/tutorials/topics/${slug}`,
  deleteTopics: (slug: string) => `/tutorials/topics/${slug}`,
};
