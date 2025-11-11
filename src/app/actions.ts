'use server';

import { suggestJewelryForStyle } from '@/ai/flows/style-based-jewelry-suggestions';
import { z } from 'zod';

const inputSchema = z.object({
  styleDescription: z.string().min(10, "Please describe your style in a bit more detail."),
});

type State = {
  message: string;
  suggestions: string[];
  errors?: {
    styleDescription?: string[];
  };
};

export async function getSuggestions(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = inputSchema.safeParse({
    styleDescription: formData.get('styleDescription'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      suggestions: [],
    };
  }

  try {
    const result = await suggestJewelryForStyle(validatedFields.data);
    if (!result.suggestions || result.suggestions.length === 0) {
      return {
        message: 'No suggestions found. Try a different description.',
        suggestions: [],
      }
    }
    return { message: 'success', suggestions: result.suggestions };
  } catch (error) {
    console.error(error);
    return { message: 'An error occurred on our server. Please try again later.', suggestions: [] };
  }
}
