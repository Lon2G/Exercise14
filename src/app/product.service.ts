import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  datas=[
{"Cateid":"cate1","CateName":"nuoc ngot",
"Products":[
{"ProductId":"p1","ProductName":"Coca","Price":100,
"Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROkPysrXRt8OUPZ8aPUbU1MXkDQlGZ8t1_oguaim0OaWF-y8HBqSPZ-FvgrR_-xl0NFji-GFrnO9iA28JR3z05yWTtyahRjyeYKxLZFNs&s=10"},
{"ProductId":"p2","ProductName":"Pepsi","Price":300,
"Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtWrbTzkyiMoNDq9k0IHYOcvOLRR47PIyQtPjzhxWwYP0JmqY8e5Mzoy0i_JuSjk1P-UqQ9yjzVDFnGw04bHoxfTvSYqXaU-vsA6NT_2g&s"},
{"ProductId":"p3","ProductName":"Sting","Price":200,
"Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTrJ4vMnBP_wYaKEdIF6uUQZsu4AcVtdYaUA&s"},
]
},
{"Cateid":"cate2","CateName":"Bia",
"Products":[
{"ProductId":"p4","ProductName":"Heleiken","Price":500,
"Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1x1wOLO6IKGefWu3T5ZzzJfM5rRiQk8b3EQ&s"},
{"ProductId":"p5","ProductName":"333","Price":400,
"Image":"https://product.hstatic.net/200000264775/product/6pm3pdm6pnii_6804dac4964a44e9a0c6a59627fb0852_master.jpg"},
{"ProductId":"p6","ProductName":"Sai Gon","Price":600,
"Image":"https://cdn.tgdd.vn/Products/Images/2282/158346/bhx/bia-sai-gon-lager-330ml-202110111039276926.jpg"},
]
},
]
constructor() { }

getAllCategories() {
  return this.datas;
}

getCategoryById(id: string) {
  return this.datas.find(c => c.Cateid === id);
}

getCategoryByName(name: string) {
  return this.datas.find(c => c.CateName.toLowerCase() === name.toLowerCase());
}
}
