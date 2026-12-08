
import { NextRequest } from "next/server";

import { contactValidationSchema } from "@/validation/contact.validation";
import { createContact } from "@/services/contact.service";

import {
  successResponse,
  errorResponse,
} from "@/interfaces/response";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate using Zod
    const validation = contactValidationSchema.safeParse(body);

    if (!validation.success) {
      return errorResponse(
        validation.error.issues[0]?.message || "Invalid data",
        400
      );
    }

    // Save validated data
    await createContact(validation.data);

    return successResponse(
      "Your enquiry has been submitted successfully.",
      201
    );

  } catch (error) {
    console.error("Contact API Error:", error);

    return errorResponse(
      "Unable to submit your enquiry. Please try again.",
      500
    );
  }
}
