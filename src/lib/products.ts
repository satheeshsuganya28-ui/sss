import placeholderData from './placeholder-images.json';

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

const productImages = placeholderData.placeholderImages.filter(img => img.id.startsWith('prod_'));

export const products: Product[] = [
  {
    id: 'prod_1',
    name: 'The Solitaire',
    price: '$2,450',
    description: 'A timeless classic, this solitaire ring features a brilliant-cut diamond set in a 18k white gold band. The epitome of elegance and simplicity.',
    imageUrl: productImages.find(img => img.id === 'prod_1')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_1')?.imageHint || '',
  },
  {
    id: 'prod_2',
    name: 'Ethereal Cascade Necklace',
    price: '$5,200',
    description: 'Drape yourself in luxury with this stunning necklace, featuring a delicate cascade of diamonds that dance with every movement.',
    imageUrl: productImages.find(img => img.id === 'prod_2')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_2')?.imageHint || '',
  },
  {
    id: 'prod_3',
    name: 'Stella Stud Earrings',
    price: '$1,100',
    description: 'Simple yet radiant, these diamond stud earrings are a versatile addition to any jewelry collection, perfect for everyday wear or special occasions.',
    imageUrl: productImages.find(img => img.id === 'prod_3')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_3')?.imageHint || '',
  },
  {
    id: 'prod_4',
    name: 'Eternity Tennis Bracelet',
    price: '$7,800',
    description: 'An unbroken line of brilliant-cut diamonds makes this tennis bracelet a symbol of everlasting love and a truly breathtaking piece.',
    imageUrl: productImages.find(img => img.id === 'prod_4')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_4')?.imageHint || '',
  },
  {
    id: 'prod_5',
    name: 'The Heritage Ring',
    price: '$4,600',
    description: 'Inspired by vintage designs, this engagement ring features a magnificent central diamond accented by intricate milgrain detailing.',
    imageUrl: productImages.find(img => img.id === 'prod_5')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_5')?.imageHint || '',
  },
  {
    id: 'prod_6',
    name: 'Ruby Radiance Pendant',
    price: '$3,150',
    description: 'A fiery ruby-red gemstone takes center stage, encircled by a brilliant halo of sparkling diamonds. A piece that exudes passion and sophistication.',
    imageUrl: productImages.find(img => img.id === 'prod_6')?.imageUrl || '',
    imageHint: productImages.find(img => img.id === 'prod_6')?.imageHint || '',
  },
];
