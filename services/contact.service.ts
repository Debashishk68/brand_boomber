
import { connectDB } from "@/config/db";
import Contact from "@/schemas/contactSchema";
import { ContactInput } from "@/types/contact.types";

// Create contact enquiry
export async function createContact(data: ContactInput) {
  await connectDB();

  const contact = await Contact.create({
    name: data.name,
    email: data.email,
    phone: data.phone,
    topic: data.topic,
    message: data.message,
  });

  return contact;
}

// Get all enquiries
export async function getAllContacts() {
  await connectDB();

  return Contact.find()
    .sort({ createdAt: -1 })
    .lean();
}

// Get enquiry by ID
export async function getContactById(id: string) {
  await connectDB();

  return Contact.findById(id).lean();
}

// Update enquiry status
export async function updateContactStatus(
  id: string,
  status: "new" | "contacted" | "completed"
) {
  await connectDB();

  return Contact.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).lean();
}

// Delete enquiry
export async function deleteContact(id: string) {
  await connectDB();

  return Contact.findByIdAndDelete(id);
}
