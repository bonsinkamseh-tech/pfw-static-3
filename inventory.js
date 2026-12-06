/* PUBLISHED INVENTORY
   These items show for EVERY visitor.
   1) Put the photo in the matching folder:  images/office/  images/living/  images/storage/  images/home/
   2) Add one line below for it. Remove a line to remove the item.
   Fields: img (file path), title, price (optional, e.g. "$85"), note (optional short description),
           stock (optional: "out" = Out of stock. Leave it out and the item shows as In stock),
           qty (optional: number available, e.g. qty: 6 shows "6 available"; 1-2 shows "Only 2 left"; qty: 0 = Out of stock automatically)
   NOTE: the items below are SAMPLES with placeholder pictures. Delete them and add your own.
*/
window.PFW_INVENTORY = {
  
  office:  [
    { img: "images/office/black-office-chair.jpg", title: "Black office chair", price: "$45", note: "Good condition, adjustable height", qty: 6 },
    { img: "images/office/oak-desk.jpg", title: "Oak desk", price: "$120", note: "Sturdy desk with side drawer unit", qty: 0 },
    { img: "images/office/Plastic-folding-chair.jpg", title: "Plastic folding chair", price: "$15", note: "Material: Plastic and metal -Color: White", qty: 197 },
  ],
  living:  [
    { img: "images/living/grey-sofa.jpg", title: "Grey 3-seater sofa", price: "$250", note: "Comfortable, clean fabric", qty: 2 },
    { img: "images/living/coffee-table.jpg", title: "Wood coffee table", price: "$55", note: "Solid top, easy to match", qty: 0 },
    { img: "images/living/TV bench.jpg", title: "Tv Bench 90*26*45 cm", price: "$20", note: "Featuring a rectangular top, a lower shelf and a thick block legs.", qty: 2 },
   {img: "images/living/Dark-media-console-Fw.jpg", title: "Dark media console", price: "$59.99", note: "This media console has a black finished with dark wood cabinetdoors and silver legs. It features an open shelf for electronics and 2 side cabinets for storage. it measures 120 * 33.5 * 52.5CM", qty: 1 },
],
  storage: [
    { img: "images/storage/bookcase.jpg", title: "5-shelf bookcase", price: "$75", note: "Plenty of room for books and decor", qty: 1 },
    { img: "images/storage/steel-shelf.jpg", title: "Steel garage shelf", price: "$60", note: "Heavy-duty, 4 levels", qty: 5 },
    { img: "images/storage/wardrobe.jpg", title: "Two-door wardrobe", price: "$140", note: "Hanging space and shelf", qty: 0 },
  ],
  home:    [
    { img: "images/home/table-lamp.jpg", title: "Table lamp", price: "$18", note: "Warm light, ready to use", qty: 8 },
    { img: "images/home/dining-chair.jpg", title: "Wooden dining chair", price: "$25", note: "Sold individually", qty: 0 },
    { img: "images/home/round dining table.jpg",  title: "Knoll Round Counterheight Table", price: "$49.99", note: "42\"W * 42\"D * 29\"H Condition excellent", qty: 4 },
  ]
};
window.PFW_SOCIAL = {
  facebook:  "https://www.facebook.com/share/1DRAxRFG7t/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/Prime_funiture_warehouse",
  tiktok:    "https://www.tiktok.com/@Prime.funiture.wa",
  linkedin:  "https://www.linkedin.com/company/144188639/admin/dashboard/"
};

 window.PFW_CONTACT = {
  email: "primefuniturewarehouse@gmail.com"
};