import Image from 'next/image';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/products';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="group overflow-hidden rounded-lg border-none shadow-sm transition-all duration-300 hover:shadow-xl">
      <CardContent className="p-0">
        <div className="relative aspect-square">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={product.imageHint}
          />
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="icon" variant="secondary" className="rounded-full h-9 w-9" aria-label="Add to wishlist">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-4 space-y-2 text-center">
          <h3 className="font-semibold text-lg">{product.name}</h3>
          <p className="font-headline text-muted-foreground">{product.price}</p>
          <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
            <ShoppingBag className="mr-2 h-4 w-4" />
            Add to Bag
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
