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

  office: [
    {
      imgs: [
        "images/office/black-office-chair.jpg",
        "images/office/black-office-chair-2.jpg",
        "images/office/black-office-chair-3.jpg"
      ],
      title: "Black office chair",
      price: "$45",
      note: "Good condition, adjustable height",
      qty: 6
    },

    {
      imgs: [
        "images/office/Dynabook-labtop-bags-01.jpg",
        "images/office/Dynabook-labtop-bags-02.jpg",
        "images/office/Dynabook-labtop-bags-03.jpg"
      ],
      title: "Dynaabook Laptop bags",
      price: "$10",
      note: "condition:New, adjustable height",
      qty: 75
    },


    {
      imgs: [
        "images/office/oak-desk.jpg",
        "images/office/oak-desk-2.jpg"
      ],
      title: "Oak desk",
      price: "$120",
      note: "Sturdy desk with side drawer unit",
      qty: 0
    },
    {
      imgs: [
        "images/office/Plastic-Folding-Chairs-02.jpg",
        "images/office/Plastic-Folding-Chairs-03.jpg",
        "images/office/Plastic-Folding-Chairs-04.jpg"
      ],
      title: "Event folding chairs White",
      price: "$15",
      note: "Material: Plastic and metal - Color: White",
      qty: 197
    }
  ],

  living: [
    {
      imgs: [
        "images/living/grey-sofa.jpg",
        "images/living/grey-sofa-2.jpg",
        "images/living/grey-sofa-3.jpg"
      ],
      title: "Grey 3-seater sofa",
      price: "$250",
      note: "Comfortable, clean fabric",
      qty: 2
    },
    {
      imgs: [
        "images/living/coffee-table.jpg",
        "images/living/coffee-table-2.jpg"
      ],
      title: "Wood coffee table",
      price: "$55",
      note: "Solid top, easy to match",
      qty: 0
    }
  ],

  storage: [
    {
      imgs: [
        "images/storage/bookcase.jpg",
        "images/storage/bookcase-2.jpg"
      ],
      title: "5-shelf bookcase",
      price: "$75",
      note: "Plenty of room for books and decor",
      qty: 1
    }
  ],

  home: [
    {
      imgs: [
        "images/home/Dining-chair-01.JPG",
        "images/home/Dining-chair-02.JPG",
        "images/home/Dining-chair-03.JPG"
      ],
      title: "Dining chair",
      price: "$45",
      note: "Sturdy construction, comfortable seating",
      qty: 2
    }
  ]
};

window.PFW_SOCIAL = {
  facebook:  "https://www.facebook.com/share/1DRAxRFG7t/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/Prime_funiture_warehouse",
  tiktok:    "https://www.tiktok.com/@prime.funiture.wa",
  linkedin:  "https://www.linkedin.com/company/144188639/admin/dashboard/"
};

 window.PFW_CONTACT = {
  email: "primefuniturewarehouse@gmail.com"
};