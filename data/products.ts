import productsData from './products.json'

export interface Product {
  id: number
  name: string
  category: string
  image: string
  href: string
}

export const products: Product[] = productsData
