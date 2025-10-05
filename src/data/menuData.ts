export interface MenuItem {
  name: string;
  price: string;
  description: string;
  isVegetarian?: boolean;
  pieces?: string;
}

export interface MenuCategory {
  title: string;
  subtitle?: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    title: "Dimsums & Baos",
    subtitle: "Steamed Bao",
    items: [
      {
        name: "Cantonese Mushrooms Bao",
        price: "₹459",
        description: "Crispy Chilli Tossed Mushrooms Filled With Chilli Mayo",
        isVegetarian: true,
      },
      {
        name: "Chilly Chicken Bao",
        price: "₹509",
        description: "Crispy Fried Chicken Cucumber Drizzled With Our Special Chilli Sauce",
      },
      {
        name: "Crunchy Tofu Bao",
        price: "₹509",
        description: "Fried Toffu Tossed In Chilli Garlic Sauce",
        isVegetarian: true,
      },
      {
        name: "Korean Katsu Chicken Bao",
        price: "₹509",
        description: "Chilli Chicken Served With Chilli Garlic Soy Sauce",
      },
      {
        name: "Paneer And Vegetables Bao",
        price: "₹459",
        description: "Paneer,Onions& Green Veggies Tossed In Chilli Garlic Sauce",
        isVegetarian: true,
      },
      {
        name: "Schezwan Fried Prawns Bao",
        price: "₹559",
        description: "Prawns fried in schezwan sauce",
      },
    ],
  },
  {
    title: "Dimsums",
    subtitle: "5 Pcs",
    items: [
      {
        name: "Broccoli And Chestnut",
        price: "₹459",
        description: "Minced Broccoli With Chestnut",
        isVegetarian: true,
      },
      {
        name: "Chicken Burnt Garlic Dimsims",
        price: "₹509",
        description: "Chicken Tossed With Burn Garlic",
      },
      {
        name: "Chicken Chilli Oil",
        price: "₹509",
        description: "Spicy Chicken Soaked In Chilli Oil",
      },
      {
        name: "Chicken Hot Basil Dimsums",
        price: "₹509",
        description: "Minced Chicken With Spicy Basil",
      },
      {
        name: "Chicken Pan Fried Gyoza Dimsum",
        price: "₹509",
        description: "Delicious minced chicken fried and wrapper in gyoza",
      },
      {
        name: "Chinese Mix Veg",
        price: "₹459",
        description: "Minced Vegetables",
        isVegetarian: true,
      },
      {
        name: "Spinach And Cheese",
        price: "₹459",
        description: "Cream Cheese With Spinach",
        isVegetarian: true,
      },
      {
        name: "Yellow Curry Chicken Dimsum",
        price: "₹509",
        description: "Made with delicious thai yellow curry and some minced chicken",
      },
    ],
  },
  {
    title: "Dimsum Platters",
    subtitle: "9 Pcs",
    items: [
      {
        name: "Non Veg Dimsum Platter",
        price: "₹1,009",
        description: "Chicken Chilli Oil (3 pcs), Chicken Burnt Garlic (3 pcs), Chicken Hot Basil (3 pcs)",
      },
      {
        name: "Veg Dimsum Platter",
        price: "₹909",
        description: "Chinese Mix Veg (3 pcs), Chicken Chilli Oil (3 pcs), Spinach & Cheese (3 pcs)",
        isVegetarian: true,
      },
    ],
  },
  {
    title: "Main Course - Individual Bowls",
    items: [
      { name: "Butter Garlic Hot Stone Dolset Bowl Non-Veg", price: "₹809", description: "Traditional hot stone bowl" },
      { name: "Butter Garlic Hot Stone Dolset Bowl Veg", price: "₹659", description: "Traditional hot stone bowl", isVegetarian: true },
      { name: "Chilli Ramen Bowl Non-Veg", price: "₹809", description: "Spicy japanese flavoured broth" },
      { name: "Chilli Ramen Bowl Veg", price: "₹659", description: "Spicy japanese flavoured broth", isVegetarian: true },
      { name: "Mapo Tofu Bowl Non-Veg", price: "₹809", description: "Tobanjan miso infused curry" },
      { name: "Mapo Tofu Bowl Veg", price: "₹659", description: "Tobanjan miso infused curry", isVegetarian: true },
      { name: "Miso Ramen Bowl Non-Veg", price: "₹809", description: "A traditional japanese dish with umami flavoured miso" },
      { name: "Miso Ramen Bowl Veg", price: "₹659", description: "A traditional japanese dish with umami flavoured miso", isVegetarian: true },
      { name: "Spicy Basil Hot Stone Dolset Bowl Non-Veg", price: "₹809", description: "Traditional hot stone bowl" },
      { name: "Spicy Basil Hot Stone Dolset Bowl Veg", price: "₹659", description: "Traditional hot stone bowl", isVegetarian: true },
      { name: "Three Pepper Hot Stone Dolset Bowl Non-Veg", price: "₹809", description: "Traditional hot stone bowl" },
      { name: "Three Pepper Hot Stone Dolset Bowl Veg", price: "₹659", description: "Traditional hot stone bowl", isVegetarian: true },
      { name: "Tuk Tuk Curry Bowl Non-Veg", price: "₹809", description: "Yellow curry with vegetables" },
      { name: "Tuk Tuk Curry Bowl Veg", price: "₹659", description: "Yellow curry with vegetables", isVegetarian: true },
      { name: "Udon Noodles Bowl Non-Veg", price: "₹809", description: "Cooked in delicious basil sauce" },
      { name: "Udon Noodles Bowl Veg", price: "₹659", description: "Cooked in delicious basil sauce", isVegetarian: true },
    ],
  },
  {
    title: "Curries",
    items: [
      { name: "Black Bean Non-Veg", price: "₹709", description: "Made with tangy black bean sauce" },
      { name: "Black Bean Veg", price: "₹609", description: "Made with tangy black bean sauce", isVegetarian: true },
      { name: "Burmese Curry Non-Veg", price: "₹709", description: "Burma's age old secret curry" },
      { name: "Burmese Curry Veg", price: "₹609", description: "Burma's age old secret curry", isVegetarian: true },
      { name: "Chilli Garlic Non-Veg", price: "₹709", description: "Inspired by chinese street food" },
      { name: "Chilli Garlic Veg", price: "₹609", description: "Inspired by chinese street food", isVegetarian: true },
      { name: "Japanese Curry Non-Veg", price: "₹709", description: "Thick umami flavoured curry" },
      { name: "Japanese Curry Veg", price: "₹609", description: "Thick umami flavoured curry", isVegetarian: true },
      { name: "Thai Green Curry Non-Veg", price: "₹709", description: "Authentic style spicy thai curry" },
      { name: "Thai Green Curry Veg", price: "₹609", description: "Authentic style spicy thai curry", isVegetarian: true },
      { name: "Thai Red Curry Non-Veg", price: "₹709", description: "Authentic style thai curry" },
      { name: "Thai Red Curry Veg", price: "₹609", description: "Authentic style thai curry", isVegetarian: true },
    ],
  },
  {
    title: "Rice",
    items: [
      { name: "Burnt Garlic Rice Non Veg", price: "₹409", description: "" },
      { name: "Burnt Garlic Rice Veg", price: "₹409", description: "Traditional Indo-Chinese fried rice with fresh vegetables tossed in garlic", isVegetarian: true },
      { name: "Steamed Rice", price: "₹209", description: "Traditional rice to go with curries", isVegetarian: true },
      { name: "Sticky Rice", price: "₹309", description: "Glutinous, low carb rice with rich antioxidant properties", isVegetarian: true },
    ],
  },
  {
    title: "Noodles",
    items: [
      { name: "Butter And Burnt Garlic Noodles Non Veg", price: "₹509", description: "Chinese style noodles tossed with butter garlic and healthy vegetables" },
      { name: "Butter And Burnt Garlic Noodles Veg", price: "₹409", description: "Chinese style noodles tossed with butter garlic and healthy vegetables", isVegetarian: true },
      { name: "Dan Dan Noodles Non Veg", price: "₹509", description: "Hot and spicy noodles served with crushed peanuts" },
      { name: "Dan Dan Noodles Veg", price: "₹409", description: "Hot and spicy noodles served with crushed peanuts", isVegetarian: true },
      { name: "Pan Fried Noodles Non Veg", price: "₹509", description: "Pan fried noodles served with our delicious spicy basil sauce" },
      { name: "Pan Fried Noodles Veg", price: "₹409", description: "Pan fried noodles served with our delicious spicy basil sauce", isVegetarian: true },
      { name: "Singaporean Hakka Noodles Non Veg", price: "₹509", description: "Wok tossed noodles with rich curry powder flavoured and exotic vegetables" },
      { name: "Singaporean Hakka Noodles Veg", price: "₹409", description: "Wok tossed noodles with rich curry powder flavoured and exotic vegetables", isVegetarian: true },
      { name: "Stir Fried Tangy Noodles Non Veg", price: "₹709", description: "Pad thai noodles cooked in our special chilli sauce with peanut,basil,bok choy" },
      { name: "Stir Fried Tangy Noodles Veg", price: "₹609", description: "Pad thai noodles cooked in our special chilli sauce with peanut,basil,bok choy", isVegetarian: true },
      { name: "Yaki Udon Non Veg", price: "₹709", description: "Japanese thick noodles with tonkotsu flavour" },
      { name: "Yaki Udon Veg", price: "₹609", description: "Japanese thick noodles with tonkotsu flavour", isVegetarian: true },
    ],
  },
  {
    title: "From The Seas Of East Asia",
    items: [
      { name: "Nasi Goreng", price: "₹859", description: "Spicy stir fried rice made using Indonesian flavours and recipes served with chicken and fried eggs" },
      { name: "Nasi Lemak", price: "₹859", description: "A traditional Malaysian Favorite with Coconut rice Served with Fried Chicken Peanuts Cucumber and Fried Eggs" },
      { name: "Pad Krapow Gai", price: "₹859", description: "A traditional Thai delicacy cooked using minced chicken glazed with Thai Sauces and served with Rice and Fried Eggs" },
      { name: "Tori Teriyaki", price: "₹859", description: "Authentic japanese grilled chicken soaked in teriyaki sauce and served with rice" },
    ],
  },
  {
    title: "Sushi Rolls - Veg",
    items: [
      { name: "Asparagus Tempura Roll", price: "₹509", description: "Asparagus And Crispy Tenkats", isVegetarian: true },
      { name: "Avocado & Cheese Roll", price: "₹509", description: "Avocado, Cream Cheese and Sesame seeds", isVegetarian: true },
      { name: "California Veg Roll", price: "₹509", description: "Cucumber, Avocado, Asparagus, Sesame Seeds", isVegetarian: true },
      { name: "Crackling Spinach Roll", price: "₹509", description: "Crispy SpinachTempura", isVegetarian: true },
      { name: "Spiced Shitake Roll", price: "₹509", description: "Shiktake, Togarashi, Spring Onion, Teriyaki", isVegetarian: true },
    ],
  },
  {
    title: "Sushi Rolls - Non Veg",
    items: [
      { name: "American California Roll", price: "₹609", description: "Crabstick, avocado, cucumber, tobiko" },
      { name: "Chicken Katsu Roll", price: "₹609", description: "Chicken, cucumber, teriyaki, spicy mayo" },
      { name: "Prawn Tempura", price: "₹609", description: "Prawns, crispy bread crumb, teriyaki, spicy mayo" },
      { name: "Spicy Salmon Roll", price: "₹809", description: "Salmon, spring onion, togarashi, tobanjan" },
    ],
  },
  {
    title: "Special Sushi Rolls",
    subtitle: "8pcs",
    items: [
      { name: "Dragon Roll", price: "₹1,009", description: "Prawn tempura, avocado, sesame seeds, tobiko, japanese mayo" },
      { name: "Rock Shrimp Roll", price: "₹1,009", description: "Crabstick, avocado, rock shrimp dynamite sauce" },
      { name: "Samurai Roll", price: "₹1,009", description: "Crabstick, avocado, cucumber, prawns,torched salmon, mayo" },
      { name: "Sunshine Roll", price: "₹1,009", description: "Crabstick, avocado, cheese, tobiko,torched salmon" },
    ],
  },
  {
    title: "Sushi Maki Bowls",
    items: [
      { name: "Avocado & Cheese Maki Bowl", price: "₹909", description: "Avocado, sushi rice, philadelphia cheese,sesame seeds, japanese mayo", isVegetarian: true },
      { name: "Piri Chicken Sushi Bowl", price: "₹1,009", description: "Avocado, sushi rice, deep fried chicken,togarashi, spicy mayo" },
      { name: "Prawn Tempura Sushi Bowl", price: "₹1,059", description: "Avocado, sushi rice, breaded prawns,teriyaki sauce,cucumber, spicy mayo" },
      { name: "Tatami Sushi Bowl", price: "₹909", description: "Avocado, sushi rice, cucumber,tofu, chef special mayo", isVegetarian: true },
    ],
  },
  {
    title: "Sushi Platter",
    subtitle: "12pcs",
    items: [
      { name: "Non-Veg Sushi Platter", price: "₹1,409", description: "Prawn Tempura (4pcs),Chicken Katsu Roll (4 Pcs),American California Roll (4 Pcs)" },
      { name: "Veg Sushi Platter", price: "₹1,309", description: "Asparagus Tempura Roll (4 Pcs), California Veg Roll (4 Pcs),Crackling Spinach Roll (4 Pcs)", isVegetarian: true },
    ],
  },
  {
    title: "Nigiri Sushi - Veg",
    subtitle: "5 Pcs",
    items: [
      { name: "Avocado & Cheese Nigiri", price: "₹709", description: "Avocado, rice", isVegetarian: true },
      { name: "Shitake Nigiri", price: "₹709", description: "Shiitake Mushrooms, rice", isVegetarian: true },
    ],
  },
  {
    title: "Nigiri Sushi - Non-veg",
    subtitle: "5pcs",
    items: [
      { name: "Crab Stick Nigiri", price: "₹809", description: "Crabstick, rice" },
      { name: "Ebi Nigiri", price: "₹809", description: "Prawns, rice" },
      { name: "Salmon Nigiri Raw", price: "₹1,009", description: "Salmon, rice" },
      { name: "Salmon Nigiri Torched", price: "₹1,009", description: "Torched salmon,rice" },
      { name: "Tuna Nigiri", price: "₹809", description: "Tuna, rice" },
    ],
  },
  {
    title: "Appetizers - Veg Starters",
    items: [
      { name: "Crispy Shiitake Mushroom", price: "₹609", description: "Crispy Fried Shiitake Mushroom in Plum Chilli Sauce", isVegetarian: true },
      { name: "Crispy Water Chestnut And Lotus Stem", price: "₹485", description: "Crispy And Honey Chilly Tossed Vegtables", isVegetarian: true },
      { name: "Kaffir Lime Spring Roll Veg", price: "₹485", description: "Tossed Vegetables in Thai Rolls", isVegetarian: true },
      { name: "Kung Pao Potato", price: "₹485", description: "An Ancient Recipe with Crispy Baby Potato", isVegetarian: true },
      { name: "Salted Edamame", price: "₹609", description: "Japanese Green Soya Beans", isVegetarian: true },
      { name: "Schezwan Paneer", price: "₹485", description: "Spicy Cottage Cheese and Bell Peppers Cooked in Schezwan Pepper Sauce", isVegetarian: true },
      { name: "Silken Tofu In Blackbean", price: "₹609", description: "Butter Fried Tofu with a Choice of Black Bean Sauce/Plum Sauce", isVegetarian: true },
      { name: "Silken Tofu In Plum Sauce", price: "₹609", description: "Butter Fried Tofu with a Choice of Black Bean Sauce/Plum Sauce", isVegetarian: true },
      { name: "Thai Basil Paneer", price: "₹485", description: "Crispy Fried Paneer with Basil Sauce", isVegetarian: true },
    ],
  },
  {
    title: "Appetizers - Non Veg Starters",
    items: [
      { name: "Hot Basil Chicken", price: "₹585", description: "Chicken in Hot Basil Sauce with Bell Pepper" },
      { name: "Kaffir Lime Spring Roll Chicken", price: "₹585", description: "Tossed Chicken in Thai Rolls" },
      { name: "Kung Pao Chicken", price: "₹585", description: "South Asian Style Chicken with Cashew Nuts and Pepper" },
      { name: "Pork Chashu", price: "₹685", description: "6 Hours Braised Super Soft Pork Belly in Sakura Sauce" },
      { name: "Satay Chicken", price: "₹585", description: "Thai Style Chicken Skewers in Peanut Sauce" },
      { name: "Tori Katsu", price: "₹685", description: "Bread Crumbed Fried Chicken in Bulldog and Creamy Mayo Sauce" },
      { name: "Tori No Kara Chicken", price: "₹685", description: "Japanese Fried Chicken Tossed in Mustard and Mayo" },
      { name: "Wok Tossed Chicken", price: "₹585", description: "Diced Chicken Black Pepper Garlic Butter Tossed" },
      { name: "Yaki Tory", price: "₹585", description: "Grilled Chicken in Yaki Tori Sauce" },
    ],
  },
  {
    title: "Sea Food Starters",
    items: [
      { name: "Burnt Garlic Prawns", price: "₹909", description: "Deep Fried Prawns Tossed in Butter Garlic" },
      { name: "Fish In Chilli Basil", price: "₹709", description: "Spicy Fish cooked in Chilli Basil Sauce" },
      { name: "Grilled Sole Fish", price: "₹709", description: "Grilled Sole Fish with Lemon Butter Garlic Sauce" },
      { name: "Prawn Tempura Tiger", price: "₹909", description: "Japanese Tiger Prawns with Dashi Sauce & Spicy Mayo" },
      { name: "Shrimps Popcorn Dynamite", price: "₹709", description: "Deep Fried Shrimps with Special Dynamite Sauce" },
    ],
  },
  {
    title: "Appetizer Platters",
    items: [
      { name: "Non-Veg Appetizer Platter", price: "₹1,309", description: "Kung Pao Chicken, Kafir Lime Spring Roll, Wok Tossed Chicken, Satay Chicken" },
      { name: "Veg Appetizer Platter", price: "₹1,009", description: "Thai Basil Paneer, Kung Pao Potato, Crispy Water Chestnut Lotus Stem, Kafir Lime Spring Roll", isVegetarian: true },
    ],
  },
  {
    title: "Soups",
    items: [
      { name: "Kimchi Jiggae Soup Chicken", price: "₹359", description: "Authentic Korean Kimchi Soup" },
      { name: "Manchow Soup Chicken", price: "₹359", description: "Spicy Vegetable Soup With Fried Noodles" },
      { name: "Manchow Soup Veg", price: "₹309", description: "Spicy Vegetable Soup With Fried Noodles", isVegetarian: true },
      { name: "Miso Veg Soup", price: "₹309", description: "Authentic Soyabean Soup With Tofu&Seaweed", isVegetarian: true },
    ],
  },
  {
    title: "Salads",
    items: [
      { name: "Som Tom Veg Salad", price: "₹409", description: "Thai Raw Papaya Salad in a House Tangy Dressing", isVegetarian: true },
      { name: "Wakami Seaweed Veg Salad", price: "₹409", description: "Seaweed,Cucumber,Sesame Seeds With Authentic Japanese Salad Dressing", isVegetarian: true },
    ],
  },
  {
    title: "Soft Drinks",
    items: [
      { name: "Diet Coke", price: "₹159", description: "", isVegetarian: true },
      { name: "Regular Coke", price: "₹159", description: "", isVegetarian: true },
      { name: "Voda Mineral Water", price: "₹80", description: "", isVegetarian: true },
      { name: "Zero Cola", price: "₹159", description: "", isVegetarian: true },
      { name: "Red Bull", price: "₹159", description: "", isVegetarian: true },
    ],
  },
  {
    title: "Tea & Coffee",
    items: [
      { name: "Cold Coffee", price: "₹209", description: "", isVegetarian: true },
    ],
  },
  {
    title: "Mocktails",
    items: [
      { name: "Peach Ice Tea", price: "₹259", description: "", isVegetarian: true },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Chocolate Dumplings", price: "₹309", description: "Heavenly delicious choco dumplings", isVegetarian: true },
      { name: "Nutella Brownie", price: "₹309", description: "Chocolate and nutella based brownie", isVegetarian: true },
    ],
  },
];
