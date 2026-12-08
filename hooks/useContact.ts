
"use client";

import { useMutation } from "@tanstack/react-query";
import { contactAPI } from "@/api/contact.api";
import { ContactInput } from "@/types/contact.types";

export function useContact() {
  const mutation = useMutation({
    mutationFn: (data: ContactInput) => contactAPI(data),
  });

  return {
    submitContact: mutation.mutateAsync,
    loading: mutation.isPending,
    success: mutation.data?.success
      ? mutation.data.message
      : "",
    error: mutation.error?.message ||
      (mutation.data?.success === false
        ? mutation.data.message
        : ""),
    reset: mutation.reset,
  };
}
