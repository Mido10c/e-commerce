import { MESSAGE } from '@common/index';
import { CategoryRepository } from '@models/index';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { Category } from './entities/category.entity';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async create(category: Category) {
    const categoryExsit = await this.categoryRepository.getOne({
      slug: category.slug,
    });
    if (categoryExsit)
      throw new ConflictException(MESSAGE.Category.alreadyExist);
    return await this.categoryRepository.create(category);
  }

  findAll(query: any) {
    return this.categoryRepository.getAll({}, {}, {}, query);
  }

  findOne(id: string | Types.ObjectId) {
    const category = this.categoryRepository.getOne(
      { _id: id },
      {},
      {
        populate: [
          { path: 'createdBy', select: 'userName email' },
          { path: 'updatedBy', select: 'userName email' },
        ],
      },
    );
    if (!category) throw new NotFoundException(MESSAGE.Category.notFound);
    return category;
  }

  async update(id: string, category: Category) {
    const categoryExist = await this.categoryRepository.getOne({
      slug: category.slug,
      _id: { $ne: id },
    });
    if (categoryExist)
      throw new ConflictException(MESSAGE.Category.alreadyExist);
    return await this.categoryRepository.updateOne({ _id: id }, category, {
      new: true,
    });
  }

  remove(id: number) {
    return `This action removes a #${id} category`;
  }
}
