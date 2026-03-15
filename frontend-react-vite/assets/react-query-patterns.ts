// ==========================================
// PATTERN 1: QUERY (Filename: *-query.ts)
// ==========================================
import { useQuery } from "@tanstack/react-query";
import { QUERY_KEY } from "@/commons/constants/query-key";
import { getCategory } from "@/api/category";

export const useCategory = () => {
  return useQuery({
    queryKey: [QUERY_KEY.CATEGORY],
    queryFn: () => getCategory(),
  });
};

// ==========================================
// PATTERN 2: MUTATION (Filename: *-mutation.ts)
// ==========================================
import { uploadFiles } from "@/api/commons";
import { useMutation } from "@tanstack/react-query";
import message from "@/components/message";

export const useUploadFileMutation = () => {
  return useMutation({
    mutationFn: (file: File) => uploadFiles({ files: [file] }),
    onSuccess: () => {
      // do invalidate query
    },
    onError: (error) => {
      const errorData = error?.response?.data;
      const errorMsg = errorData?.error_message || "Gagal mengupload file";
      message.error(errorMsg);
    },
  });
};
