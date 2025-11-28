import { Types } from 'mongoose';
import slugify from 'slugify';
import { CreateProductDto } from '../dto/create-product.dto';
import { Product } from '../entities/product.entity';

export class ProductFactoryService {
  createProduct(createProductDto: CreateProductDto, user: any) {
    const product = new Product();

    product.name = createProductDto.name;
    product.slug = slugify(createProductDto.name);
    product.description = createProductDto.description;

    product.categoryId = new Types.ObjectId(createProductDto.categoryId);
    product.brandId = new Types.ObjectId(createProductDto.brandId);
    product.createdBy = user._id;
    product.updatedBy = user._id;

    product.price = createProductDto.price;
    product.discountAmount = createProductDto.discountAmount;
    product.discountType = createProductDto.discountType;
    product.stock = createProductDto.stock;
    product.sold = 0;

    product.colors = createProductDto.colors;
    product.sizes = createProductDto.sizes;

    return product;
  }
}
