"use server";

import { generateProductDescription } from "@/ai/flows/generate-product-description";
import { z } from "zod";

const GenerateDescriptionSchema = z.object({
  productName: z.string().min(2, { message: "Product name must be at least 2 characters." }),
  productCategory: z.string(),
  keyFeatures: z.string(),
});

export type State = {
  errors?: {
    productName?: string[];
    productCategory?: string[];
    keyFeatures?: string[];
    _form?: string[];
  };
  message?: string | null;
  description?: string | null;
};

export async function generateDescriptionAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = GenerateDescriptionSchema.safeParse({
    productName: formData.get("name"),
    productCategory: formData.get("category"),
    keyFeatures: formData.get("keyFeatures"),
  });
  
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Missing Fields. Failed to Generate Description.",
    };
  }

  const { productName, productCategory, keyFeatures } = validatedFields.data;

  try {
    const result = await generateProductDescription({
      productName,
      productCategory,
      keyFeatures,
    });
    return { description: result.description, message: "Description generated successfully." };
  } catch (error) {
    console.error(error);
    return { message: "An error occurred while generating the description." };
  }
}
