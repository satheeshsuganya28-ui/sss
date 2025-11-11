'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Sparkles, Wand2 } from 'lucide-react';
import { getSuggestions } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

const initialState = {
  message: '',
  suggestions: [],
  errors: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? 'Thinking...' : 'Get Suggestions'}
      <Wand2 className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function AiRecommender() {
  const [state, formAction] = useFormState(getSuggestions, initialState);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg border-accent/50 bg-card">
      <CardHeader className="text-center">
        <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit mb-2">
            <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <CardTitle className="font-headline text-3xl">AI Style Advisor</CardTitle>
        <CardDescription className="font-body text-base">
          Describe an occasion, a mood, or a style, and let our AI find the perfect piece for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="styleDescription" className="sr-only">
              Describe your style
            </Label>
            <Textarea
              id="styleDescription"
              name="styleDescription"
              placeholder="e.g., 'A classic look for a black-tie wedding' or 'Something modern and minimalist for daily wear'"
              className="min-h-[100px] bg-background"
              aria-describedby="style-error"
            />
             {state.errors?.styleDescription && (
              <p id="style-error" className="text-sm font-medium text-destructive">
                {state.errors.styleDescription[0]}
              </p>
            )}
          </div>
          <SubmitButton />
        </form>

        {state.suggestions && state.suggestions.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold mb-4">Our Suggestions For You:</h3>
            <ul className="space-y-2 list-disc list-inside text-muted-foreground">
              {state.suggestions.map((suggestion, index) => (
                <li key={index} className="font-body">{suggestion}</li>
              ))}
            </ul>
          </div>
        )}
        {state.message && state.message !== 'success' && !state.errors?.styleDescription && (
            <p className="mt-4 text-sm text-destructive">{state.message}</p>
        )}
      </CardContent>
    </Card>
  );
}
