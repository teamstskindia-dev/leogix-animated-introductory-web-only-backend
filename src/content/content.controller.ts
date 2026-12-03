import { Controller, Get, NotFoundException, Param } from "@nestjs/common";
import { CONTENT, PRODUCTS } from "./content.data";

@Controller()
export class ContentController {
  /** Everything the homepage needs in one call. */
  @Get("content")
  getContent() {
    return { ...CONTENT, products: PRODUCTS };
  }

  @Get("products")
  getProducts() {
    return PRODUCTS;
  }

  @Get("products/:slug")
  getProduct(@Param("slug") slug: string) {
    const product = PRODUCTS.find((p) => p.slug === slug);
    if (!product) throw new NotFoundException(`No Leogix product called "${slug}"`);
    return product;
  }
}
