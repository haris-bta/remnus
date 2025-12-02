"use server";

import { generateProductDescription } from "@/ai/flows/generate-product-description";
import { z } from "zod";

const GenerateDescriptionSchema = z.object({
  productName: z.string().min(2, { message: "Nama produk minimal 2 karakter." }),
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
      message: "Data Kurang. Gagal Membuat Deskripsi.",
    };
  }

  const { productName, productCategory, keyFeatures } = validatedFields.data;

  try {
    const result = await generateProductDescription({
      productName,
      productCategory,
      keyFeatures,
    });
    return { description: result.description, message: "Deskripsi berhasil dibuat." };
  } catch (error) {
    console.error(error);
    return { message: "Terjadi kesalahan saat membuat deskripsi." };
  }
}
