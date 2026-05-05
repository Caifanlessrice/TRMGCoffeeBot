import type { MenuItem } from '../types'

export const MENU_DATA: MenuItem[] = [
  // ─── OLD TEA HUT ────────────────────────────────────────────
  // Coffee
  { id: 'oth-ko', place: 'old-tea-hut', name: 'Coffee O (Kopi O)', category: 'Coffee', priceRegular: 2.10, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-k', place: 'old-tea-hut', name: 'Coffee (Kopi)', category: 'Coffee', priceRegular: 2.20, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Po (Less Milk)', 'Gah Nai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-kc', place: 'old-tea-hut', name: 'Coffee C (Kopi C)', category: 'Coffee', priceRegular: 2.30, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-yyo', place: 'old-tea-hut', name: 'Yuan Yang O', category: 'Coffee', priceRegular: 2.60, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-yy', place: 'old-tea-hut', name: 'Yuan Yang', category: 'Coffee', priceRegular: 2.60, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-yyc', place: 'old-tea-hut', name: 'Yuan Yang C', category: 'Coffee', priceRegular: 2.60, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-hko', place: 'old-tea-hut', name: 'Honey Coffee O', category: 'Coffee', priceRegular: 2.00, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-hk', place: 'old-tea-hut', name: 'Honey Milk Coffee', category: 'Coffee', priceRegular: 2.00, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-ako', place: 'old-tea-hut', name: 'Almond Coffee O', category: 'Coffee', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Siu Dai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-ak', place: 'old-tea-hut', name: 'Almond Milk Coffee', category: 'Coffee', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Siu Dai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-gmk', place: 'old-tea-hut', name: 'Gula Melaka Milk Coffee', category: 'Coffee', priceRegular: 3.00, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  // Tea
  { id: 'oth-to', place: 'old-tea-hut', name: 'Tea O (Teh O)', category: 'Tea', priceRegular: 2.10, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-t', place: 'old-tea-hut', name: 'Tea (Teh)', category: 'Tea', priceRegular: 2.20, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Po (Less Milk)', 'Gah Nai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-tc', place: 'old-tea-hut', name: 'Tea C (Teh C)', category: 'Tea', priceRegular: 2.30, priceLarge: null, customizationOptions: ['Siu Dai', 'Gah Dai', 'Kosong', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-hlet', place: 'old-tea-hut', name: 'Honey Lemon Tea', category: 'Tea', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-hlit', place: 'old-tea-hut', name: 'Honey Lime Tea', category: 'Tea', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-at', place: 'old-tea-hut', name: 'Almond Milk Tea', category: 'Tea', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Siu Dai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-gt', place: 'old-tea-hut', name: 'Ginger Milk Tea', category: 'Tea', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Siu Dai', 'Peng (Iced)'], isAvailable: true },
  { id: 'oth-gmt', place: 'old-tea-hut', name: 'Gula Melaka Milk Tea', category: 'Tea', priceRegular: 3.00, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  // Local Favs
  { id: 'oth-mo', place: 'old-tea-hut', name: 'Milo O', category: 'Local Favs', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-mc', place: 'old-tea-hut', name: 'Milo C', category: 'Local Favs', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-md', place: 'old-tea-hut', name: 'Iced Milo Dino 🦕', category: 'Local Favs', priceRegular: 4.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'oth-horo', place: 'old-tea-hut', name: 'Horlicks O', category: 'Local Favs', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-horc', place: 'old-tea-hut', name: 'Horlicks C', category: 'Local Favs', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-hd', place: 'old-tea-hut', name: 'Iced Horlicks Dino 🦕', category: 'Local Favs', priceRegular: 4.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'oth-ao', place: 'old-tea-hut', name: 'Almond O', category: 'Local Favs', priceRegular: 2.50, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  { id: 'oth-am', place: 'old-tea-hut', name: 'Almond Milk', category: 'Local Favs', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Peng (Iced)'], isAvailable: true },
  // Non-Caffeinated
  { id: 'oth-hle', place: 'old-tea-hut', name: 'Honey Lemon', category: 'Non-Caffeinated', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'oth-hg', place: 'old-tea-hut', name: 'Honey Ginger', category: 'Non-Caffeinated', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'oth-shle', place: 'old-tea-hut', name: 'Sparkling Honey Lemon', category: 'Non-Caffeinated', priceRegular: 4.30, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'oth-sle', place: 'old-tea-hut', name: 'Iced Salted Lemon', category: 'Non-Caffeinated', priceRegular: 3.80, priceLarge: null, customizationOptions: [], isAvailable: true },

  // ─── YA KUN ─────────────────────────────────────────────────
  // Hot Drinks
  { id: 'yk-k', place: 'ya-kun', name: 'Coffee (Kopi)', category: 'Hot Drinks', priceRegular: 2.00, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-ko', place: 'ya-kun', name: 'Coffee O (Kopi O)', category: 'Hot Drinks', priceRegular: 1.80, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-kc', place: 'ya-kun', name: 'Coffee C (Kopi C)', category: 'Hot Drinks', priceRegular: 2.20, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-t', place: 'ya-kun', name: 'Tea (Teh)', category: 'Hot Drinks', priceRegular: 2.00, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-to', place: 'ya-kun', name: 'Tea O (Teh O)', category: 'Hot Drinks', priceRegular: 1.80, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-tc', place: 'ya-kun', name: 'Tea C (Teh C)', category: 'Hot Drinks', priceRegular: 2.20, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-yy', place: 'ya-kun', name: 'Yuan Yang', category: 'Hot Drinks', priceRegular: 2.10, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-yyo', place: 'ya-kun', name: 'Yuan Yang O', category: 'Hot Drinks', priceRegular: 1.90, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-yyc', place: 'ya-kun', name: 'Yuan Yang C', category: 'Hot Drinks', priceRegular: 2.30, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-milo', place: 'ya-kun', name: 'Milo (Hot)', category: 'Hot Drinks', priceRegular: 2.40, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-horlicks', place: 'ya-kun', name: 'Horlicks (Hot)', category: 'Hot Drinks', priceRegular: 2.40, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-let', place: 'ya-kun', name: 'Lemon Tea', category: 'Hot Drinks', priceRegular: 3.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-gt', place: 'ya-kun', name: 'Ginger Milk Tea', category: 'Hot Drinks', priceRegular: 2.70, priceLarge: null, customizationOptions: ['Siu Dai'], isAvailable: true },
  { id: 'yk-ct', place: 'ya-kun', name: 'Chinese Tea', category: 'Hot Drinks', priceRegular: 2.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-bhl', place: 'ya-kun', name: 'Buzzy Honey Lemon', category: 'Hot Drinks', priceRegular: 3.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-sb', place: 'ya-kun', name: 'Silky Barley', category: 'Hot Drinks', priceRegular: 3.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  // Cold Drinks
  { id: 'yk-ik', place: 'ya-kun', name: 'Iced Coffee (Kopi Peng)', category: 'Cold Drinks', priceRegular: 2.90, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-iko', place: 'ya-kun', name: 'Iced Coffee O', category: 'Cold Drinks', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-ikc', place: 'ya-kun', name: 'Iced Coffee C', category: 'Cold Drinks', priceRegular: 3.10, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-it', place: 'ya-kun', name: 'Iced Tea (Teh Peng)', category: 'Cold Drinks', priceRegular: 2.90, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-ito', place: 'ya-kun', name: 'Iced Tea O', category: 'Cold Drinks', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-itc', place: 'ya-kun', name: 'Iced Tea C', category: 'Cold Drinks', priceRegular: 3.10, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-iyy', place: 'ya-kun', name: 'Iced Yuan Yang', category: 'Cold Drinks', priceRegular: 3.00, priceLarge: null, customizationOptions: ['Siu Dai', 'Kosong'], isAvailable: true },
  { id: 'yk-imilo', place: 'ya-kun', name: 'Iced Milo', category: 'Cold Drinks', priceRegular: 3.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-ihorlicks', place: 'ya-kun', name: 'Iced Horlicks', category: 'Cold Drinks', priceRegular: 3.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-ilet', place: 'ya-kun', name: 'Iced Lemon Tea', category: 'Cold Drinks', priceRegular: 3.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-igt', place: 'ya-kun', name: 'Iced Ginger Milk Tea', category: 'Cold Drinks', priceRegular: 3.40, priceLarge: null, customizationOptions: ['Siu Dai'], isAvailable: true },
  { id: 'yk-isb', place: 'ya-kun', name: 'Iced Silky Barley', category: 'Cold Drinks', priceRegular: 3.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-ibhl', place: 'ya-kun', name: 'Iced Buzzy Honey Lemon', category: 'Cold Drinks', priceRegular: 3.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  // Toast & Food
  { id: 'yk-toast-kaya', place: 'ya-kun', name: 'Kaya Toast with Butter', category: 'Toast & Food', priceRegular: 2.60, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-toast-french', place: 'ya-kun', name: 'French Toast with Kaya', category: 'Toast & Food', priceRegular: 2.60, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-toast-butter', place: 'ya-kun', name: 'Butter Sugar Toast', category: 'Toast & Food', priceRegular: 2.60, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-toast-cheese', place: 'ya-kun', name: 'Smoked Cheese French Toast', category: 'Toast & Food', priceRegular: 3.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-toastwich', place: 'ya-kun', name: 'Toastwich (Rendang/Char Siew/Tuna/Otah)', category: 'Toast & Food', priceRegular: 4.20, priceLarge: null, customizationOptions: ['Rendang Chicken', 'Chicken Char Siew', 'Tuna Mayo', 'Fish Otah'], isAvailable: true },
  { id: 'yk-eggs', place: 'ya-kun', name: 'Soft Boiled Eggs (2 pcs)', category: 'Sides', priceRegular: 2.00, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-crackers', place: 'ya-kun', name: 'Kaya Butter Crackers', category: 'Sides', priceRegular: 2.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'yk-set', place: 'ya-kun', name: 'Value Set (Toast + Eggs + Drink)', category: 'Value Sets', priceRegular: 5.60, priceLarge: null, customizationOptions: [], isAvailable: true },

  // ─── HUGGS COFFEE ───────────────────────────────────────────
  // Classic
  { id: 'hg-americano', place: 'huggs', name: 'Americano', category: 'Classic', priceRegular: 5.80, priceLarge: 6.80, customizationOptions: ['Hot', 'Iced', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-wamericano', place: 'huggs', name: 'White Americano', category: 'Classic', priceRegular: 5.80, priceLarge: 6.80, customizationOptions: ['Hot', 'Iced', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-flatwhite', place: 'huggs', name: 'Flat White', category: 'Classic', priceRegular: 6.40, priceLarge: 7.40, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Soy Milk (+$0.50)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-cortado', place: 'huggs', name: 'Cortado', category: 'Classic', priceRegular: 6.90, priceLarge: 7.90, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Soy Milk (+$0.50)', 'Extra Shot (+$1)'], isAvailable: true },
  { id: 'hg-latte', place: 'huggs', name: 'Cafe Latte', category: 'Classic', priceRegular: 6.90, priceLarge: 7.90, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Soy Milk (+$0.50)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-cappuccino', place: 'huggs', name: 'Cappuccino', category: 'Classic', priceRegular: 6.90, priceLarge: 7.90, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Soy Milk (+$0.50)', 'Extra Shot (+$1)'], isAvailable: true },
  { id: 'hg-mocha', place: 'huggs', name: 'Mocha', category: 'Classic', priceRegular: 7.50, priceLarge: 8.50, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-hazelnut', place: 'huggs', name: 'Hazelnut Latte', category: 'Classic', priceRegular: 7.40, priceLarge: 8.40, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-vanilla', place: 'huggs', name: 'Vanilla Latte', category: 'Classic', priceRegular: 7.40, priceLarge: 8.40, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-caramel', place: 'huggs', name: 'Caramel Latte', category: 'Classic', priceRegular: 7.40, priceLarge: 8.40, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Extra Shot (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-irish', place: 'huggs', name: 'Irish Crème Latte', category: 'Classic', priceRegular: 7.40, priceLarge: 8.40, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Extra Shot (+$1)'], isAvailable: true },
  // Specialty
  { id: 'hg-coldbrew', place: 'huggs', name: 'Archipelago Cold Brew', category: 'Specialty', priceRegular: 6.40, priceLarge: 7.40, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-latgula', place: 'huggs', name: 'Latte Gula', category: 'Specialty', priceRegular: 7.50, priceLarge: 8.50, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-turmeric', place: 'huggs', name: 'Turmeric Oat Latte', category: 'Specialty', priceRegular: 7.50, priceLarge: 8.50, customizationOptions: ['Hot', 'Iced', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-matcha', place: 'huggs', name: 'Matcha Latte', category: 'Specialty', priceRegular: 8.10, priceLarge: 9.10, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Soy Milk (+$0.50)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-hojicino', place: 'huggs', name: 'Hoji-cino', category: 'Specialty', priceRegular: 8.10, priceLarge: 9.10, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  // Frappe
  { id: 'hg-frap-mocha', place: 'huggs', name: 'Espresso Mocha Frappe', category: 'Frappe', priceRegular: 8.70, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-frap-gula', place: 'huggs', name: 'Espresso Gula Frappe', category: 'Frappe', priceRegular: 8.70, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-frap-matcha', place: 'huggs', name: 'Japanese Matcha Frappe', category: 'Frappe', priceRegular: 8.70, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-frap-choc', place: 'huggs', name: 'Pure Double Chocolate Frappe', category: 'Frappe', priceRegular: 8.70, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  // Tea
  { id: 'hg-masala', place: 'huggs', name: 'Masala Tea', category: 'Tea', priceRegular: 4.20, priceLarge: 5.20, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-ginger-tea', place: 'huggs', name: 'Ginger Tea', category: 'Tea', priceRegular: 4.20, priceLarge: 5.20, customizationOptions: ['Hot', 'Iced', 'Less Sugar'], isAvailable: true },
  { id: 'hg-cardamom', place: 'huggs', name: 'Cardamom Tea', category: 'Tea', priceRegular: 4.20, priceLarge: 5.20, customizationOptions: ['Hot', 'Iced', 'Less Sugar'], isAvailable: true },
  { id: 'hg-breakfast', place: 'huggs', name: 'English Breakfast Tea', category: 'Tea', priceRegular: 4.60, priceLarge: 5.60, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Less Sugar'], isAvailable: true },
  { id: 'hg-earlgrey', place: 'huggs', name: 'Earl Grey Tea', category: 'Tea', priceRegular: 4.60, priceLarge: 5.60, customizationOptions: ['Hot', 'Iced', 'Oat Milk (+$1)', 'Less Sugar'], isAvailable: true },
  { id: 'hg-green', place: 'huggs', name: 'Green Tea', category: 'Tea', priceRegular: 4.60, priceLarge: 5.60, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-thaimtea', place: 'huggs', name: 'Iced Thai Milk Tea', category: 'Tea', priceRegular: 5.20, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-peachgreen', place: 'huggs', name: 'Iced Peach & Green Tea', category: 'Tea', priceRegular: 5.80, priceLarge: null, customizationOptions: ['Less Sugar', 'No Sugar'], isAvailable: true },
  // Local Kopi/Teh
  { id: 'hg-kopi-o', place: 'huggs', name: 'Kopi O', category: 'Local Beverages', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-kopi', place: 'huggs', name: 'Kopi', category: 'Local Beverages', priceRegular: 3.20, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-kopi-c', place: 'huggs', name: 'Kopi C', category: 'Local Beverages', priceRegular: 3.40, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-teh-o', place: 'huggs', name: 'Teh O', category: 'Local Beverages', priceRegular: 2.80, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-teh', place: 'huggs', name: 'Teh', category: 'Local Beverages', priceRegular: 3.20, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-teh-c', place: 'huggs', name: 'Teh C', category: 'Local Beverages', priceRegular: 3.40, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
  { id: 'hg-ikopi-o', place: 'huggs', name: 'Iced Kopi O Grande', category: 'Local Beverages', priceRegular: 4.30, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-ikopi', place: 'huggs', name: 'Iced Kopi Grande', category: 'Local Beverages', priceRegular: 4.50, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-ikopi-c', place: 'huggs', name: 'Iced Kopi C Grande', category: 'Local Beverages', priceRegular: 4.80, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-iteh', place: 'huggs', name: 'Iced Teh Grande', category: 'Local Beverages', priceRegular: 4.50, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-iteh-c', place: 'huggs', name: 'Iced Teh C Grande', category: 'Local Beverages', priceRegular: 4.80, priceLarge: null, customizationOptions: [], isAvailable: true },
  // Food
  { id: 'hg-croissant', place: 'huggs', name: 'Butter Croissant', category: 'Food', priceRegular: 4.10, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-choc-croissant', place: 'huggs', name: 'Chocolate Croissant', category: 'Food', priceRegular: 4.60, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-blueberry-muffin', place: 'huggs', name: 'Blueberry Muffin', category: 'Food', priceRegular: 5.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-banana-muffin', place: 'huggs', name: 'Banana Walnut Muffin', category: 'Food', priceRegular: 5.20, priceLarge: null, customizationOptions: [], isAvailable: true },
  { id: 'hg-wrap', place: 'huggs', name: 'Wrap (Pesto/Butter Chicken/Satay/Turkey Ham)', category: 'Food', priceRegular: 7.50, priceLarge: null, customizationOptions: ['Pesto Mushroom', 'Butter Chicken', 'Satay Chicken', 'Turkey Ham & Cheese', 'Mexican Beef', 'Thai Chicken'], isAvailable: true },
  { id: 'hg-hotchoc', place: 'huggs', name: 'French Hot Chocolate', category: 'Other', priceRegular: 7.20, priceLarge: 8.20, customizationOptions: ['Hot', 'Iced', 'Less Sugar', 'No Sugar'], isAvailable: true },
  { id: 'hg-lemon-honey', place: 'huggs', name: 'Sicilian Lemon Honey', category: 'Other', priceRegular: 5.20, priceLarge: null, customizationOptions: ['Hot', 'Iced'], isAvailable: true },
]

export function getMenuByPlace(place: string): MenuItem[] {
  return MENU_DATA.filter(item => item.place === place && item.isAvailable)
}

export function getCategoriesByPlace(place: string): string[] {
  const items = getMenuByPlace(place)
  return [...new Set(items.map(i => i.category))]
}

export function getItemById(id: string): MenuItem | undefined {
  return MENU_DATA.find(item => item.id === id)
}
