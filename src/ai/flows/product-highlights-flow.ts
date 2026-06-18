'use server';
/**
 * @fileOverview A Genkit flow for generating personalized product highlights for the UYGUN.cu Organik Market homepage.
 *
 * - productHighlights - A function that generates a selection of 'Yeni Ürün', 'Öne Çıkan', or 'En Çok Satan'.
 * - ProductHighlightsInput - The input type for the productHighlights function.
 * - ProductHighlightsOutput - The return type for the productHighlights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductHighlightsInputSchema = z.object({
  userId: z.string().optional().describe('Optional user ID for personalized recommendations.'),
  userInterests: z.array(z.string()).optional().describe('Keywords or categories representing user interests for personalization (e.g., ["organik kahvaltılık", "bakliyat", "ekolojik temizlik"]).'),
  productCatalog: z.array(z.object({
    id: z.string().describe('Unique product identifier.'),
    name: z.string().describe('Name of the product.'),
    category: z.string().describe('Category the product belongs to.'),
    description: z.string().describe('A brief description of the product.'),
  })).describe('A list of available products in the catalog in JSON format.'),
});
export type ProductHighlightsInput = z.infer<typeof ProductHighlightsInputSchema>;

const ProductHighlightItemSchema = z.object({
  type: z.enum(['Yeni Ürün', 'Öne Çıkan', 'En Çok Satan']).describe('Öne çıkarma türü: Yeni Ürün, Öne Çıkan veya En Çok Satan.'),
  productId: z.string().describe('The ID of the highlighted product from the provided catalog.'),
  productName: z.string().describe('The name of the highlighted product.'),
  description: z.string().describe('A short, AI-generated description highlighting the key appeal of the product in Turkish.'),
});
export type ProductHighlightItem = z.infer<typeof ProductHighlightItemSchema>;

const ProductHighlightsOutputSchema = z.object({
  highlights: z.array(ProductHighlightItemSchema).describe('A list of curated product highlights.'),
});
export type ProductHighlightsOutput = z.infer<typeof ProductHighlightsOutputSchema>;

export async function productHighlights(input: ProductHighlightsInput): Promise<ProductHighlightsOutput> {
  return productHighlightsFlow(input);
}

const productHighlightsPrompt = ai.definePrompt({
  name: 'productHighlightsPrompt',
  input: { schema: ProductHighlightsInputSchema },
  output: { schema: ProductHighlightsOutputSchema },
  prompt: `You are an AI assistant for "UYGUN.cu Organik Market" tasked with curating product highlights.
Your goal is to select 6-8 diverse organic, natural, and eco-friendly products from the provided product catalog and categorize them as 'Yeni Ürün', 'Öne Çıkan', or 'En Çok Satan'.
For each selected product, generate a short, enticing description IN TURKISH that highlights clean ingredients, freshness, natural production, conscious shopping, or everyday usefulness.
Crucially, the 'productId' in your output MUST be one of the 'id' values from the 'productCatalog' provided below.
Consider any provided user interests for personalization; if no specific interests are given, focus on general popular trends or a diverse selection of products from various categories.

Here is the product catalog (in JSON format):
{{{json productCatalog}}}

{{#if userInterests}}
The user has expressed interest in the following: {{json userInterests}}
{{/if}}

Please provide the output in JSON format, following the specified schema. All text must be in Turkish.
`,
});

const productHighlightsFlow = ai.defineFlow(
  {
    name: 'productHighlightsFlow',
    inputSchema: ProductHighlightsInputSchema,
    outputSchema: ProductHighlightsOutputSchema,
  },
  async (input) => {
    const {output} = await productHighlightsPrompt(input);
    return output!;
  }
);
