
import axios from "axios";
import {
  ContactInput,
  ContactResponse,
} from "@/types/contact.types";

export async function contactAPI(
  data: ContactInput
): Promise<ContactResponse> {
  try {
    const response = await axios.post<ContactResponse>(
      "/api/contact",
      data
    );

    return response.data;
  } catch (error) {
    console.error("Contact API Error:", error);

    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Unable to submit your enquiry. Please try again.",
      };
    }

    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
