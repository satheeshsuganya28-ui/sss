import Image from 'next/image';
import { MessageSquare } from 'lucide-react';
import { products } from '@/lib/products';
import placeholderData from '@/lib/placeholder-images.json';
import ProductCard from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { AiRecommender } from '@/components/ai-recommender';
import { Card } from '@/components/ui/card';

export default function Home() {
  const heroImage = placeholderData.placeholderImages.find(img => img.id === 'hero_main');
  const tryOnImage = placeholderData.placeholderImages.find(img => img.id === 'try_on');

  return (
    <>
      <div className="relative w-full h-[60vh] md:h-[80vh]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl drop-shadow-md">
            Exquisite Diamonds, Timeless Designs
          </h1>
          <p className="mt-4 max-w-xl text-lg md:text-xl font-body drop-shadow">
            Discover the artistry of Karaikudi Jewels, where every piece tells a story of elegance and tradition.
          </p>
          <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            Shop Now
          </Button>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-card">
        <div className="container max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl">Featured Collection</h2>
            <p className="text-muted-foreground mt-2 text-lg">Handpicked treasures for the discerning collector.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-7xl">
           <AiRecommender />
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-card">
        <div className="container max-w-7xl">
            <Card className="overflow-hidden shadow-none border-none bg-transparent md:bg-card">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="relative aspect-[4/5]">
                        {tryOnImage && (
                          <Image
                            src={tryOnImage.imageUrl}
                            alt={tryOnImage.description}
                            fill
                            className="object-cover md:rounded-l-lg"
                            data-ai-hint={tryOnImage.imageHint}
                          />
                        )}
                    </div>
                    <div className="p-8 md:p-16 text-center md:text-left">
                        <h2 className="font-headline text-3xl md:text-4xl">See It On, Before You Own It</h2>
                        <p className="text-muted-foreground mt-4 text-lg">
                            Our groundbreaking Virtual Try-On feature uses augmented reality to let you see how our jewelry looks on you, right from your home.
                        </p>
                        <Button size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
                            Try It Now
                        </Button>
                    </div>
                </div>
            </Card>
        </div>
      </section>

      {/* Customer Support Chatbot Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button size="icon" className="rounded-full h-14 w-14 shadow-lg bg-primary hover:bg-primary/90">
          <MessageSquare className="h-7 w-7" />
          <span className="sr-only">Open Chat</span>
        </Button>
      </div>
    </>
  );
}
