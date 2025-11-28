import { MESSAGE } from '@common/*';
import { ProductRepository } from '@models/index';
import { Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { BrandService } from '../brand/brand.service';
import { CategoryService } from '../category/category.service';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryService: CategoryService,
    private readonly brandService: BrandService,
  ) {}

  async create(product: Product, user: any) {
    // cheack category exist
    await this.categoryService.findOne(product.categoryId);
    // cheack brand exist
    await this.brandService.findOne(product.brandId);
    // cheack product exist
    const productExist = await this.productRepository.getOne({
      slug: product.slug,
      $or: [{ createdBy: user._id }, { updatedBy: user._id }],
    }); // create or update
    if (productExist) {
      return await this.update(productExist._id, product);
    }

    return await this.productRepository.create(product);
  }

  findAll() {
    return `This action returns all product`;
  }

  async findOne(id: string) {
    const product = await this.productRepository.getOne({ _id: id });
    if (!product) throw new NotFoundException(MESSAGE.Product.notFound);
    return product;
  }

  async update(id: string | Types.ObjectId, product: Product) {
    const productExist = await this.productRepository.getOne({ _id: id });
    if (!productExist) throw new NotFoundException(MESSAGE.Product.notFound);
    product.stock += productExist.stock;

    const colors = this.addToSet(product.colors, productExist.colors);
    product.colors = Array.from(colors);

    const sizes = this.addToSet(product.sizes, productExist.sizes);
    product.sizes = Array.from(sizes);
    return await this.productRepository.updateOne({ _id: id }, product, {
      new: true,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }

  addToSet(newDate: string[], oldData: string[]) {
    const items = new Set<string>(oldData);
    for (const item of newDate) {
      items.add(item);
    }
    return items;
  }
}
