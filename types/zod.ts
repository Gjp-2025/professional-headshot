import { z } from "zod";

// This function creates the schema with translated error messages
export const createFileUploadFormSchema = (errorMessage: string) => z.object({
  name: z
    .string()
    .min(1)
    .max(50)
    .regex(/^[a-zA-Z ]+$/, errorMessage),
  type: z.string().min(1).max(50),
});

// Default schema for backward compatibility
export const fileUploadFormSchema = createFileUploadFormSchema("Only letters and spaces are allowed");