import { Model } from 'mongoose';
import { AbstractRepository } from '../abstract.repository';
import { Customer } from './customer.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CustomerRepository extends AbstractRepository<Customer> {
  constructor(
    @InjectModel(Customer.name) private readonly customerModel: Model<Customer>,
  ) {
    super(customerModel);
  }
}
