// ==========================================
// PATTERN 1: API TYPES (Filename: type.ts)
// ==========================================
// Use this pattern to define API request and response types.
export type TCategory = {
  id: string;
  name: string;
  createdAt: string;
};

export type TGetCategoryParams = {
  page?: number;
  per_page?: number;
  sort_by?: string;
  order?: string;
  search?: string;
};

// ==========================================
// PATTERN 2: API CALLS (Filename: index.ts)
// ==========================================
// Use this pattern for API calls using axios.
// Always wrap the response with TApiResponse<T>.
import { TCategory, TGetCategoryParams } from "./type";
import { api } from "@/libs/axios/api";

export const getCategory = async (
  params: TGetCategoryParams,
): Promise<TApiResponse<TCategory[]>> => {
  const { data } = await api.get("/api/v1/category", { params });
  return data;
};
