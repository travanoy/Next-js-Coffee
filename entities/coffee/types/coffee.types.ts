export type Coffee = {
  id: string;
  name: string;
  description: string;
  subcategory: string;
  base_price: number;
  in_stock: boolean;
  image_url: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateCoffeeDto = Pick<Coffee, "name" | "base_price"> &
  Partial<Pick<Coffee, "description" | "subcategory" | "in_stock" | "image_url">>;

export type UpdateCoffeeDto = Partial<CreateCoffeeDto>;
