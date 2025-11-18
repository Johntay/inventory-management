import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from '../backend/users/users.module';
import { AuthModule } from '../backend/auth/auth.module';
import { ProductsModule } from '../backend/products/products.module';
import { CategoriesModule } from '../backend/categories/categories.module';
import { SuppliersModule } from '../backend/suppliers/suppliers.module';

@Module({
  imports: [UsersModule, AuthModule, ProductsModule, CategoriesModule, SuppliersModule ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
