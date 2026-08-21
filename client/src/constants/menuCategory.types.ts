export interface MenuDish {
  name: string
  description: string
  price: string
}

export interface MenuCategoryData {
  id: string
  title: string
  dishes: MenuDish[]
}
