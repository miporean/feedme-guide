// FeedMe Wiki — built-in pages.
//
// Every article uses the same page format as the in-browser editor (see
// js/page-render.js for the text formatting syntax). MIPOS staff can edit any
// of these pages on the site; an edited copy is stored in D1 and shown instead
// of the version here until someone clicks "Restore original".
//
// "videos": screen-recording videos by page id. They live here, not inside the page, so a staff edit of a
// page keeps its video. A page with a video gets a "Step-by-step guide | Watch video" switch.
//
// Section "style": "accordion" = collapsible box (like the Printer guide);
// anything else = plain heading + content.
const SITE_DATA = {
  "siteName": "FeedMe Wiki",
  "siteTagline": "Setup guides, tutorials, and troubleshooting for FeedMe Portal & POS",
  "portalUrl": "https://portal.feedme.com",
  "videos": {
    "pos-v8-counter": {
      "src": "video/pos/pos-v8-counter.mp4",
      "poster": "video/pos/pos-v8-counter.jpg",
      "length": "2:44"
    },
    "pos-v8-order-payment": {
      "src": "video/pos/pos-v8-order-payment.mp4",
      "poster": "video/pos/pos-v8-order-payment.jpg",
      "length": "2:20"
    },
    "pos-v8-discount": {
      "src": "video/pos/pos-v8-discount.mp4",
      "poster": "video/pos/pos-v8-discount.jpg",
      "length": "1:33"
    },
    "pos-v8-void": {
      "src": "video/pos/pos-v8-void.mp4",
      "poster": "video/pos/pos-v8-void.jpg",
      "length": "1:34"
    },
    "pos-v8-transaction": {
      "src": "video/pos/pos-v8-transaction.mp4",
      "poster": "video/pos/pos-v8-transaction.jpg",
      "length": "2:25"
    },
    "pos-v7-counter": {
      "src": "video/pos/pos-v7-counter.mp4",
      "poster": "video/pos/pos-v7-counter.jpg",
      "length": "2:38"
    },
    "pos-v7-order-payment": {
      "src": "video/pos/pos-v7-order-payment.mp4",
      "poster": "video/pos/pos-v7-order-payment.jpg",
      "length": "1:43"
    },
    "pos-v7-discount": {
      "src": "video/pos/pos-v7-discount.mp4",
      "poster": "video/pos/pos-v7-discount.jpg",
      "length": "1:34"
    },
    "pos-v7-void": {
      "src": "video/pos/pos-v7-void.mp4",
      "poster": "video/pos/pos-v7-void.jpg",
      "length": "1:18"
    },
    "pos-v7-transaction": {
      "src": "video/pos/pos-v7-transaction.mp4",
      "poster": "video/pos/pos-v7-transaction.jpg",
      "length": "2:01"
    }
  },
  "home": {
    "title": "Hi! What are you working on?",
    "subtitle": "Choose who you are below, or search all guides.",
    "roles": [
      {
        "kicker": "At the counter (POS V8)",
        "title": "I use POS V8",
        "tone": "purple",
        "desc": "Cashiers and service staff: daily work on FeedMe POS V8.",
        "links": [
          {
            "label": "Open & Close the Counter",
            "article": "pos-v8-counter"
          },
          {
            "label": "Take an Order & Payment",
            "article": "pos-v8-order-payment"
          },
          {
            "label": "Void an Item or a Whole Bill",
            "article": "pos-v8-void"
          },
          {
            "label": "Refund, Reprint & Resend",
            "article": "pos-v8-transaction"
          }
        ],
        "cta": {
          "label": "All POS V8 guides",
          "category": "pos-v8"
        }
      },
      {
        "kicker": "At the counter (POS V7)",
        "title": "I use POS V7",
        "tone": "blue",
        "desc": "Cashiers and service staff: daily work on FeedMe POS V7.",
        "links": [
          {
            "label": "Open & Close the Counter",
            "article": "pos-v7-counter"
          },
          {
            "label": "Take an Order & Payment",
            "article": "pos-v7-order-payment"
          },
          {
            "label": "Void an Item or a Whole Bill",
            "article": "pos-v7-void"
          },
          {
            "label": "Refund, Reprint & Resend",
            "article": "pos-v7-transaction"
          }
        ],
        "cta": {
          "label": "All POS V7 guides",
          "category": "pos-setup"
        }
      },
      {
        "kicker": "Owner or manager",
        "title": "I run the shop",
        "tone": "orange",
        "desc": "Menu, promotions, staff and reports in FeedMe Portal.",
        "links": [
          {
            "label": "Create a Product & Publish",
            "article": "product-setup-guide"
          },
          {
            "label": "Promotions & Vouchers",
            "category": "connect-setup"
          },
          {
            "label": "Check Sales Reports",
            "article": "report-check"
          },
          {
            "label": "Staff PIN & POS Role",
            "article": "employee-pin-setup"
          }
        ],
        "cta": {
          "label": "All Portal guides",
          "category": "portal"
        }
      }
    ],
    "popularTitle": "Most popular",
    "popular": [
      "printer-troubleshooting",
      "edit-product-guide",
      "promotion-campaign",
      "pos-v7-discount",
      "print-route-setup",
      "pos-bind-device",
      "delivery-manual-order",
      "receipt-check"
    ],
    "help": [
      { "mark": "!", "tone": "amber", "title": "Something not working?", "text": "Printer not printing and other fixes", "category": "troubleshooting" },
      { "mark": "?", "tone": "dark", "title": "Need more help?", "text": "WhatsApp MIPOS: 010-831 7630", "href": "https://wa.me/60108317630?text=Hi%20MIPOS%2C%20I%20need%20help%20with%20FeedMe%20(from%20FeedMe%20Wiki)." }
    ]
  },
  "categories": [
    {
      "id": "menu-setup",
      "section": "portal",
      "name": "Menu Setup",
      "icon": "🍽️",
      "color": "#FF6B35",
      "bgColor": "#FFF0EB",
      "description": "Create products, variants, add-on options, menu schedulers and catalogs for your restaurant.",
      "articles": [
        {
          "id": "product-setup-guide",
          "title": "Create a Product with Variants & Groups",
          "description": "Create a new product in the FeedMe Portal: set its price, add variants (e.g. Whole / Half) and add-on groups, then publish it to the POS.",
          "tags": [
            "menu",
            "product",
            "create",
            "price",
            "variant",
            "group",
            "add-on"
          ],
          "icon": "🏷️",
          "intro": "**Example used in this guide:** a **Roasted Chicken** sold as **Whole** or **Half**, with a **Chilli Level** add-on.\n\nEverything is done in the **FeedMe Portal → Menu**. When you finish, **Publish** (last section) so the POS gets the new product.",
          "sections": [
            {
              "style": "accordion",
              "title": "Create a New Product",
              "subtitle": "Name, code, photo, category and price",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Products and click \"Add product\"",
                      "text": "In the FeedMe Portal, open **Products** on the left menu, then click the orange **+ Add product** button at the top right.",
                      "images": [
                        "img/product-guide/pg-01-products.webp"
                      ]
                    },
                    {
                      "title": "Fill in the product details",
                      "text": "1. **Product code** (optional): your own short code, e.g. `R08`. The Portal warns you if the code is already used by another item.\n2. **Product name** (required): the name shown on the POS and receipt, e.g. *Roasted Chicken*.\n3. **Description** (optional): a short description of the item.\n4. **Product image**: click **Add file** or drag a photo into the box. Click the crop icon on the photo to crop or zoom it.\n5. **Categories**: choose **Sell as product with add on** for a normal menu item, then pick its category, e.g. *Roasted Delight*.",
                      "note": "Choose **Sell as add-on only** when the item is only an option inside a group (e.g. *Extra Pedas* for a chilli level group). It will not show as a menu item on its own.",
                      "images": [
                        "img/product-guide/pg-02-detail.webp"
                      ]
                    },
                    {
                      "title": "Set the price, then click \"Add\" to save",
                      "text": "Scroll down to **Price**:\n\n1. **Selling price**: the normal price, e.g. **RM30.00**.\n2. **SST**: choose the tax for this product (used only if SST is set in your restaurant profile).\n3. **Member Selling Price** (optional): a different price for each member tier.\n\nClick **Add** at the top right to save the product. See **Price Settings** below for the other price options.",
                      "images": [
                        "img/product-guide/pg-03-price.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Price Settings",
              "subtitle": "What each price option in the product does",
              "icon": "💲",
              "tone": "blue",
              "text": "All of these are in the **Price** part of the product page.\n\n| Setting | What it does |\n|---|---|\n| **Selling price** | The normal price of the product. |\n| **SST** | The tax for this product. Only applies if SST is set in the restaurant profile. |\n| **Member Selling Price** | Click **Configure member price** to set a different price for each member tier. |\n| **Price group** | Click **Add price group** to set different prices for different catalogs. |\n| **Open price** | Staff can change the price at the POS without asking for permission. Useful for items with a changing price. |\n| **Sell by unit** | Sell by weight, length or another unit. |\n| **Track costing** | Track the cost of this product. |\n| **Has a minimum price after apply discount** | Stops discounts from bringing the price below a minimum. |\n\n> **Different price for each size or option?** Use a variant. Each variant option can have its own price (see **Add Variants**).\n\n> **Takeaway charge?** This is set separately. See the **Set the Takeaway Price** page in Menu Setup."
            },
            {
              "style": "accordion",
              "title": "Add Variants (e.g. Whole / Half)",
              "subtitle": "One product with options that each have their own price",
              "icon": "🔀",
              "tone": "purple",
              "text": "Everything is done inside the **product page**. You can link a variant you already have, or create a new one there.",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "In the product, scroll to \"Variants\" and click \"Add variant\"",
                      "text": "Open the product (or start a new one with **Add product**), scroll down to **Variants** and click **+ Add variant**.",
                      "images": [
                        "img/product-guide/pg-04-variant-add.webp"
                      ]
                    },
                    {
                      "title": "Tick an existing variant, or click \"Add new variant\"",
                      "text": "The **Add variant** window lists the variants you already have.\n\n1. **Already in the list?** Tick it, e.g. *整只 Whole / 半只 Half*.\n2. **Not in the list?** Click **Add new variant** (bottom left) and go to the next step.\n3. Click **Confirm**.",
                      "images": [
                        "img/product-guide/pg-05-variant-pick.webp"
                      ]
                    },
                    {
                      "title": "New variant: enter the name and options, then click \"Add\"",
                      "text": "1. **Variant name**: a name for this set of options, e.g. *Portion*, *Cup size* or *Sugar level*.\n2. **Option values**: type each option in its own box, e.g. *Whole* and *Half*. A new empty box appears after each one. Drag the ☰ handle to change the order.\n3. Click **Add**.\n\nYou go back to the **Add variant** window. Make sure the new variant is ticked, then click **Confirm**.",
                      "note": "A variant is created once and can be reused. Next time, just tick it in the list for any other product.",
                      "images": [
                        "img/product-guide/pg-06-variant-new.webp"
                      ]
                    },
                    {
                      "title": "Set the price for each option, then save",
                      "text": "Each option gets its own row. Type the price for each option, e.g. **Whole RM55.00**.\n\nIf you leave an option's price empty, it uses the product's selling price (shown in grey, e.g. *RM30.00* for Half).\n\nClick **Add** (new product) or **Update** (existing product) to save.",
                      "images": [
                        "img/product-guide/pg-07-variant-price.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Add a Group (Add-on / Combo Choices)",
              "subtitle": "Let customers choose add-ons, e.g. chilli level, sides or set-meal items",
              "icon": "🧩",
              "tone": "green",
              "phases": [
                {
                  "label": "Part 1",
                  "title": "Create the options customers can tick (once)",
                  "steps": [
                    {
                      "title": "Go to Menu → Products and click \"Add product\"",
                      "text": "Each option in a group is its own small product, e.g. the chilli levels *Biasa*, *Pedas* and *Extra Pedas*. Open **Products** and click **+ Add product**, the same as for a normal product."
                    },
                    {
                      "title": "Enter the option name, choose \"Sell as add-on only\", then click \"Add\"",
                      "text": "1. **Option name**: e.g. *Kurang Pedas*. The Product code can stay empty.\n2. Under **Categories**, choose **Sell as add-on only**. The item is then listed under **Addon** and does not show as a menu item on its own.\n3. Click **Add**.\n\nLeave the **Selling price** at **RM0.00**. The extra charge for an option is set inside the group (Part 2).",
                      "note": "Repeat for every option, e.g. *Biasa*, *Pedas*, *Extra Pedas*. Then create the group and tick them.",
                      "images": [
                        "img/product-guide/pg-19-addon-product.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Part 2",
                  "title": "Create the group",
                  "steps": [
                    {
                      "title": "Go to Menu → Group and click \"Add group\"",
                      "text": "Open **Group** on the left menu and click **+ Add group**.",
                      "images": [
                        "img/product-guide/pg-08-group-list.webp"
                      ]
                    },
                    {
                      "title": "Enter the group name and how many choices are allowed",
                      "text": "1. **Group name**: e.g. *Chilli Level*.\n2. **Min. select / Max. select**: how many options the customer must and can choose. *Min 1, Max 1* = choose exactly one. *Min 0* = optional.",
                      "note": "Turn on **Stackable** if the customer can pick the same option more than once (e.g. 2× extra egg)."
                    },
                    {
                      "title": "Click \"Link products\", tick the options and click \"Confirm\"",
                      "text": "Click **Link products** and tick the items customers can choose, e.g. *Biasa*, *Pedas* and *Extra Pedas*. Then click **Confirm**.\n\nThe options you made in **Part 1** are listed under **Addon**. You can also link normal menu items, e.g. drinks for a set meal.",
                      "images": [
                        "img/product-guide/pg-10-link-products.webp"
                      ]
                    },
                    {
                      "title": "Set the add-on price for each option, then click \"Add\"",
                      "text": "Each linked option has its own **Price (RM)** in this group. Leave **0.00** for free options, or enter an extra charge, e.g. *Extra Pedas* **RM1.00**.\n\nTick **Default** to pre-select an option when ordering. Then click **Add** to create the group.",
                      "images": [
                        "img/product-guide/pg-09-group-form.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Part 3",
                  "title": "Add the group to a product",
                  "steps": [
                    {
                      "title": "In the product, click \"Add group\", tick the group and click \"Confirm\"",
                      "text": "Open the product, scroll to **Groups** and click **+ Add group**. Tick the group, e.g. *Kepedasan Sambal*, then click **Confirm**.",
                      "images": [
                        "img/product-guide/pg-11-group-pick.webp"
                      ]
                    },
                    {
                      "title": "Check the group is listed, then save",
                      "text": "The group and its options now show under **Groups**. Click the pencil to adjust it or the bin to remove it from this product.\n\nClick **Add** (new product) or **Update** (existing product) to save.",
                      "images": [
                        "img/product-guide/pg-12-group-added.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "takeaway-price-guide",
          "title": "Set the Takeaway Price",
          "description": "Add a takeaway charge (e.g. RM1.00 for packaging), link it to your products, then publish it to the POS.",
          "tags": [
            "menu",
            "takeaway",
            "price",
            "packaging",
            "product"
          ],
          "icon": "🥡",
          "intro": "**Example used in this guide:** a **RM1.00** takeaway charge for packaging.\n\nYou can create the charge and link products to it, or choose the charge inside a product. When you finish, **Publish** (last section) so the POS gets the change.",
          "sections": [
            {
              "style": "accordion",
              "title": "Create a Takeaway Charge",
              "subtitle": "Name, price and the products that use it",
              "icon": "🥡",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Takeaway and click \"Add takeaway\"",
                      "text": "Open **Takeaway** on the left menu and click **+ Add takeaway**. The list shows your takeaway charges, their price and how many products use them.",
                      "images": [
                        "img/product-guide/pg-13-takeaway-list.webp"
                      ]
                    },
                    {
                      "title": "Enter the name and price, link the products, then click \"Add\"",
                      "text": "1. **Takeaway title**: e.g. *Takeaway Box*.\n2. **Price**: the takeaway charge, e.g. **RM1.00**.\n3. **Link product**: tick the products that get this charge (tick a category name to select all its products), then **Confirm**.\n4. Click **Add**.",
                      "note": "Enter the **Takeaway title** first. The Portal will not let you link products until the title is filled in.",
                      "images": [
                        "img/product-guide/pg-14-takeaway-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Or Choose the Charge Inside a Product",
              "subtitle": "Set or change the takeaway charge for one product",
              "icon": "🍗",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "In the product, choose the charge under \"Takeaway\"",
                      "text": "Scroll to **Takeaway** in the product. Pick the charge, e.g. *TakeAway*, for the product and for each variant option. Choose **No preset takeaway** for no charge.\n\nKeep **App** ticked to allow takeaway for App ordering. Then click **Add** / **Update** to save.",
                      "images": [
                        "img/product-guide/pg-15-takeaway-in-product.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "edit-product-guide",
          "title": "Edit a Product",
          "description": "Change a product's code, name, description, photo, category, price and other settings in the FeedMe Portal, then publish the change to the POS.",
          "tags": [
            "menu",
            "product",
            "edit",
            "update",
            "price",
            "image",
            "category"
          ],
          "icon": "✏️",
          "intro": "**Example used in this guide:** the product **R03B Roasted Chicken (Half)**.\n\nOpen the product, change what you need in any part below, click **Update** to save, then **Publish** (last section) so the POS gets the change.",
          "sections": [
            {
              "style": "accordion",
              "title": "Find the Product",
              "subtitle": "Search by name or code and open it",
              "icon": "🔍",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Search for the product and click it",
                      "text": "Go to **Menu → Products**. Type the product name or code in **Search products**, e.g. `R03B`, then click the product row.\n\nThe **Update product** page opens. It has the same parts as **Add product**.",
                      "images": [
                        "img/product-guide/pg-16-search.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change the Code, Name & Description",
              "subtitle": "Product detail at the top of the page",
              "icon": "✏️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Edit the product details",
                      "text": "1. **Product code**: your own short code, e.g. `R03B`. The Portal warns you if another item already uses the code.\n2. **Product name**: the name shown on the POS, receipt and ordering apps.\n3. **Internal name** (optional): an extra name for your own team.\n4. **Description** (optional): a short description of the item.",
                      "note": "Click the **文A** button inside the name or description box to add the text in other languages.",
                      "images": [
                        "img/product-guide/pe-01-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change the Product Photo",
              "subtitle": "Add, replace, crop or remove the photo",
              "icon": "🖼️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add, crop or remove a photo",
                      "text": "1. **Add a new photo**: click **Add file** or drag a photo into the box.\n2. **Remove photo**: click the **✕** on the photo.\n3. **Crop / zoom**: click the crop icon on the photo.\n\n**To replace a photo:** add the new photo first, then remove the old one with **✕**.",
                      "note": "If there are several photos, the one marked **Cover** is the main photo. Click a photo to choose it as the cover.",
                      "images": [
                        "img/product-guide/pe-02-image.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change the Category",
              "subtitle": "Move the product to another category or make it an add-on",
              "icon": "🗂️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Change the category settings",
                      "text": "1. **Category**: choose a category from the list to add it. Click the **✕** on a category to remove it.\n2. **Sell as add-on only**: the item is only an option inside a group (e.g. a chilli level). It will not show as a menu item on its own.\n3. **Subcategory - menu path** (optional): e.g. *Coffee / Latte*. **Shelf life (mins)** (optional): how many minutes the item can be kept after it is made.",
                      "images": [
                        "img/product-guide/pe-03-category.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change the Price",
              "subtitle": "Selling price, SST and member price",
              "icon": "💲",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Change the selling price",
                      "text": "Scroll to **Price** and change the **Selling price**, e.g. **RM30.00 → RM32.00**. You can also change the **SST**, **Member Selling Price** and **Price setting** here.\n\nSee **Price Settings** in the **Create a Product with Variants & Groups** page for what each option does.",
                      "images": [
                        "img/product-guide/pg-17-update.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Other Settings",
              "subtitle": "Quantity limits, printing, recipe, takeaway and more",
              "icon": "⚙️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Order quantity and where it can be ordered",
                      "text": "1. **Item Quantity**: turn on a minimum or maximum quantity **per bill** or **per ordering session** (one diner's order on one device).\n2. **Order from**: where this product can be ordered. **Available for all** = all ordering channels.",
                      "images": [
                        "img/product-guide/pe-04-quantity.webp"
                      ]
                    },
                    {
                      "title": "Printing and kitchen",
                      "text": "1. **Group with parent**: when this item is an add-on, print it together with its main item.\n2. **KDS configuration**: **All at once** sends it to every kitchen department at the same time. **Sequential Dispatch** sends it to one department after another.\n3. **Linked routes**: tick which printer route gets this item, e.g. *Kitchen* or *Bar*.",
                      "note": "**Variants** and **Groups** are just below Printing. Change them the same way as in the **Create a Product with Variants & Groups** page.",
                      "images": [
                        "img/product-guide/pe-05-printing.webp"
                      ]
                    },
                    {
                      "title": "Recipe, online stock limit, takeaway and serve later",
                      "text": "1. **Inventory**: click the pencil to set the ingredients and recipe (see the **Inventory Guide**).\n2. **Product threshold for online orders**: when stock drops to this number, the product is taken off online ordering.\n3. **Takeaway**: choose the takeaway charge (see the **Set the Takeaway Price** page).\n4. **Order Pacing → Serve later**: send this item to the kitchen later than the other dishes.",
                      "images": [
                        "img/product-guide/pe-06-more.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Save Your Changes",
              "subtitle": "Update, Cancel and Change log",
              "icon": "💾",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Update\" to save",
                      "text": "1. **Update**: saves all your changes.\n2. **Change log**: shows the past changes to this product.\n\nClick **Cancel** to leave without saving.",
                      "note": "After **Update**, go to **Publish** (next section). The POS only shows the change after you Publish.",
                      "images": [
                        "img/product-guide/pe-07-save.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "order-pacing-guide",
          "title": "Order Pacing (Serve Later)",
          "description": "Send some dishes to the kitchen later than the rest of the order, e.g. desserts 15 minutes after the mains, using a timing preset linked to products.",
          "tags": [
            "order pacing",
            "serve later",
            "delay",
            "kitchen",
            "timing",
            "menu"
          ],
          "icon": "⏱️",
          "intro": "**Example used in this guide:** a **Dessert later** preset that sends desserts to the kitchen **15 minutes** later than the other dishes.\n\nOrder pacing is set in **FeedMe Portal → Menu → Order pacing**. When you finish, **Publish** the menu (last section) so the POS gets the change.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Order Pacing",
              "subtitle": "Menu → Order pacing",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Order pacing\" and add a timing preset",
                      "text": "1. Click **Order pacing** in the Menu's left menu.\n2. Click **+ Add timing preset**.",
                      "images": [
                        "img/order-pacing/op-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Create a Timing Preset",
              "subtitle": "Name, delay and the products that use it",
              "icon": "⏱️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Enter the name and delay, link the products, then click \"Create\"",
                      "text": "1. **Preset name**: e.g. *Dessert later*. Click **文A** to add the name in other languages.\n2. **Delay (mins)**: how many minutes later the item is sent to the kitchen, e.g. **15**.\n3. **Link product**: choose the products that use this delay (next step).\n4. Click **Create**.",
                      "images": [
                        "img/order-pacing/op-02-form.webp"
                      ]
                    },
                    {
                      "title": "Tick the products, then click \"Confirm\"",
                      "text": "Tick the products that should be sent later. Tick a category name to select all its products. Then click **Confirm**. The products show in the preset's list.",
                      "note": "A product's own **Order Pacing → Serve later** switch is on its product page (see the **Edit a Product** page).",
                      "images": [
                        "img/order-pacing/op-03-link.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "cooking-guide-setup",
          "title": "Cooking Guide",
          "description": "Write step-by-step cooking instructions for your dishes, with values such as cooking time, and link them to products for your kitchen staff.",
          "tags": [
            "cooking guide",
            "recipe",
            "kitchen",
            "kds",
            "steps",
            "instruction",
            "menu"
          ],
          "icon": "👨‍🍳",
          "intro": "**Example used in this guide:** a **Fried Chicken Set** guide with the step *Fry the chicken for 8 minutes, until golden brown.*\n\nCooking guides are set in **FeedMe Portal → Menu → Cooking guide**. When you finish, **Publish** the menu (last section).",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Cooking Guide",
              "subtitle": "Menu → Cooking guide",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Cooking guide\"",
                      "text": "1. Click **Cooking guide** in the Menu's left menu.\n2. Click **+ Add guide** for a new guide.\n3. Click a guide in the list to edit it. The list shows each guide's linked products and number of steps.",
                      "images": [
                        "img/cooking-guide/cg-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Create a Cooking Guide",
              "subtitle": "Name, steps and products",
              "icon": "👨‍🍳",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Enter the guide name, add steps, link products, then click \"Add\"",
                      "text": "1. **Guide name**: e.g. *Fried Chicken Set*.\n2. **Add step**: add each cooking step (next step).\n3. **Link product**: choose the products this guide is for.\n4. Click **Add**.",
                      "note": "Type the **Guide name** first. The Portal asks for it before you can add a step.",
                      "images": [
                        "img/cooking-guide/cg-02-form.webp"
                      ]
                    },
                    {
                      "title": "Add a step: variables and instruction",
                      "text": "1. **Variables** (optional): click **+ Add variable** and enter a **Key** and **Value**, e.g. key *minutes*, value *8*. The key must be **lowercase letters only**, with no spaces.\n2. **Instruction**: type what to do. Click a variable's name above the box to put it in the text. It shows as `{{minutes}}`, e.g. *Fry the chicken for {{minutes}} minutes, until golden brown.*\n3. Click **Add**. Add the other steps the same way.",
                      "images": [
                        "img/cooking-guide/cg-03-step.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Edit a Cooking Guide",
              "subtitle": "Change steps or linked products",
              "icon": "✏️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click the guide, make your changes, then click \"Update\"",
                      "text": "1. **Steps**: drag ☰ to change the order, or click the bin to remove a step. Click **+ Add step** for a new one.\n2. **Linked products**: click **Link product** to add or remove products.\n3. Click **Update**.",
                      "images": [
                        "img/cooking-guide/cg-04-edit.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "serving-sequence-guide",
          "title": "Serving Sequence",
          "description": "Set the order dishes are served in, e.g. starters, then mains, then desserts, by putting dishes into named sequences.",
          "tags": [
            "serving sequence",
            "course",
            "order",
            "kitchen",
            "menu"
          ],
          "icon": "🔢",
          "intro": "**Example used in this guide:** a sequence called **Mains** with the **Chicken** dishes.\n\nServing sequences are set in **FeedMe Portal → Menu → Serving sequence**. When you finish, **Publish** the menu (last section).",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Serving Sequence",
              "subtitle": "Menu → Serving sequence",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Serving sequence\" and add a sequence",
                      "text": "1. Click **Serving sequence** in the Menu's left menu.\n2. Click **+ Add sequence**.",
                      "images": [
                        "img/serving-sequence/ss-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Create a Sequence",
              "subtitle": "Name the course and tick its dishes",
              "icon": "🔢",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Enter the name, tick the dishes, then click \"Add sequence\"",
                      "text": "1. **Sequence name**: e.g. *Starters*, *Mains* or *Desserts*.\n2. Use the search box, **Select all**, **Expand all** or **Collapse all** to find dishes quickly.\n3. **Tick the dishes** in this sequence. Tick a category name to select all its dishes.\n4. Click **Add sequence**.",
                      "note": "Make one sequence for each course, e.g. *Starters*, *Mains*, *Desserts*. After saving, check that the list shows them in the order you want them served.",
                      "images": [
                        "img/serving-sequence/ss-02-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "catalog-guide",
          "title": "Catalog (Menus for Delivery & Other Channels)",
          "description": "Make a separate menu (catalog) with its own products, prices and tax setting, e.g. for GrabFood or Foodpanda, and see which outlets use each catalog.",
          "tags": [
            "catalog",
            "delivery",
            "grabfood",
            "foodpanda",
            "price",
            "markup",
            "tax",
            "menu"
          ],
          "icon": "📒",
          "intro": "**Example used in this guide:** the **Grab Food** catalog, and a new **Foodpanda** catalog.\n\nA catalog is a separate list of products with its own prices and tax setting, used for example by delivery companies. Your main menu (**Master product**) has all your products. Catalogs are set in **FeedMe Portal → Menu → Catalog**. After creating a catalog, **choose it for the outlet** and **Publish** (last two sections).",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Catalog",
              "subtitle": "Menu → Catalog",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Catalog\"",
                      "text": "1. Click **Catalog** in the Menu's left menu.\n2. **Catalog usage**: see which outlets use each catalog.\n3. **+ Add catalog**: make a new catalog.\n4. Click a catalog's name to open it.\n5. Click the copy icon to **duplicate** a catalog, or the bin to **delete** it.",
                      "note": "The list shows each catalog's **Tax calculation** and whether **Auto link item** is on.",
                      "images": [
                        "img/catalog/ca-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check Where Each Catalog Is Used",
              "subtitle": "Catalog usage",
              "icon": "🔎",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Catalog usage\"",
                      "text": "1. **Master product**: your main menu with all products, and the outlets and order types that use it (e.g. Dine-in, Takeaway, Pickup).\n2. Each catalog shows how many products it has and which outlets use it.",
                      "images": [
                        "img/catalog/ca-02-usage.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Add a Catalog",
              "subtitle": "Name, tax, linking and prices",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Fill in the catalog details, then click \"Add\"",
                      "text": "1. **Catalog name**: e.g. *Foodpanda*.\n2. **Tax calculation**: **Automatic** = prices are tax exclusive, and become tax inclusive for orders from a delivery company. **Manual** = set your own tax calculation for this catalog.\n3. **Group product tax**: how items in a group (add-ons, set items) are taxed: the same as the menu setting, with the parent product, or each at its own rate.\n4. **Auto link item**: automatically link products from the main catalog, and choose where they are available.\n5. **Auto markup price**: raise this catalog's prices automatically. Click **Add markup configuration** to set it up.\n6. **Link price tiers**: link a **price group** to this catalog (if none is linked, the base price is used), or use a **Price group rule** for outlets with certain tags.\n7. Click **Add**.",
                      "images": [
                        "img/catalog/ca-03-add.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Manage a Catalog",
              "subtitle": "Products, categories, groups, takeaway and settings",
              "icon": "🗂️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the catalog and use its tabs",
                      "text": "1. Tabs: **Product** (the products and prices in this catalog), **Category**, **Group**, **Takeaway** (this catalog's own takeaway charges) and **Setting** (the same settings as when you added it, then click **Save**).\n2. **Link product**: add products from your menu to this catalog.\n3. Click the back arrow to return to the catalog list.",
                      "note": "A catalog used by delivery companies affects the prices customers pay there. After changing a catalog, check its prices before you publish.",
                      "images": [
                        "img/catalog/ca-04-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Use the Catalog at an Outlet",
              "subtitle": "Menu → Publish → click the outlet → choose or tick the catalog",
              "icon": "🏪",
              "tone": "amber",
              "text": "A new catalog is **not used anywhere** until you choose it for an outlet. Do this after you create the catalog.",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click the outlet",
                      "text": "Open **Publish** in the Menu's left menu. The list shows which catalog each outlet uses for **Default**, **POS takeaway** and **Pick up**.\n\nClick the outlet's name, e.g. *MIPOS Cafe*.",
                      "images": [
                        "img/catalog/ca-05-publish-list.webp"
                      ]
                    },
                    {
                      "title": "Choose or tick the catalog, then click \"Update\"",
                      "text": "1. **Default catalog**: the outlet's main menu.\n2. **POS takeaway catalog**: the menu for takeaway orders on the POS.\n3. **Pick up catalog**: the menu for pick-up orders.\n4. **Additional catalog**: tick the extra catalogs this outlet can use for tables and delivery, e.g. *Grab Food* or *Foodpanda*.\n5. Click **Update**.",
                      "note": "Then **Publish** the outlet (next section) so the POS gets the catalog.",
                      "images": [
                        "img/catalog/ca-06-update-catalog.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu to the POS",
              "subtitle": "Do this every time you add or edit a product",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "When you have finished your changes, open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right) to update every outlet.\n\nWhen it is done, the outlet's **Status** shows **Latest**.",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**. Do it every time you add or edit something in the menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "create-new-product",
          "title": "How to Create New Product",
          "description": "Learn how to add a new product to your restaurant menu in the FeedMe Portal.",
          "tags": [
            "menu",
            "product",
            "create"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Create_New_Product__wIqj9T_8QZyDJGBhLXF35g",
          "sections": [
            {
              "title": "Overview",
              "text": "This guide walks you through creating a new product in the FeedMe Portal. Products are the core items displayed on your restaurant menu."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Navigate to Menu Management",
                      "text": "In the FeedMe Portal, go to the left sidebar and click on **\"Menu\"** to expand the menu options."
                    },
                    {
                      "title": "Click \"Create Product\"",
                      "text": "Click the **\"+ Create Product\"** button in the top-right corner of the product list page."
                    },
                    {
                      "title": "Fill in Product Details",
                      "text": "Enter the product name, description, price, and upload a product image. Set the category and any applicable tags."
                    },
                    {
                      "title": "Save and Publish",
                      "text": "Review your product details and click **\"Save\"**. Toggle the publish switch to make it visible on your menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "create-variant",
          "title": "How to Create Variant",
          "description": "Set up product variants like sizes, flavors, or other options for your menu items.",
          "tags": [
            "menu",
            "variant",
            "product"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Variant__9Pn01DdPTl2MyUK1GIl8HQ",
          "sections": [
            {
              "title": "Overview",
              "text": "Variants allow you to offer different options for a product, such as sizes (Small, Medium, Large) or flavors."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to the Product",
                      "text": "Navigate to **Menu → Products** and click on the product you want to add variants to."
                    },
                    {
                      "title": "Open Variant Settings",
                      "text": "Scroll down to the **\"Variants\"** section and click **\"+ Add Variant Group\"**."
                    },
                    {
                      "title": "Configure Variant Options",
                      "text": "Enter the variant group name (e.g., \"Size\"), then add each option with its name and price adjustment."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "edit-product",
          "title": "How to Edit Product",
          "description": "Update product details, pricing, images, and availability settings.",
          "tags": [
            "menu",
            "product",
            "edit"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Edit_Product__GmJapbynTqmO5IwGf56QwQ",
          "sections": [
            {
              "title": "Overview",
              "text": "This guide shows you how to edit existing products in your FeedMe menu."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Find the Product",
                      "text": "Go to **Menu → Products** and locate the product you want to edit. You can use the search bar to find it quickly."
                    },
                    {
                      "title": "Edit Details",
                      "text": "Click on the product to open its details. Modify the name, description, price, image, or any other fields as needed."
                    },
                    {
                      "title": "Save Changes",
                      "text": "Click **\"Save\"** to apply your changes. The updates will be reflected immediately on your menu."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "create-addon-options",
          "title": "How to Create Add-on Options",
          "description": "Set up add-on options that customers can select when ordering items.",
          "tags": [
            "menu",
            "addon",
            "options"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Create_Add-on_Options__fSm52nMiQw2FKAggRlJ9jQ",
          "sections": [
            {
              "title": "Overview",
              "text": "Add-on options allow customers to customize their orders with extras like toppings, sides, or special requests."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Navigate to Add-on Settings",
                      "text": "Go to **Menu → Add-on Options** in the FeedMe Portal sidebar."
                    },
                    {
                      "title": "Create Add-on Group",
                      "text": "Click **\"+ Create Add-on Group\"**. Enter a group name (e.g., \"Extra Toppings\") and set selection rules (min/max selections)."
                    },
                    {
                      "title": "Add Items to Group",
                      "text": "Add individual add-on items with their names and prices. Toggle availability as needed."
                    },
                    {
                      "title": "Link to Products",
                      "text": "Assign the add-on group to specific products so customers can see these options when ordering."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "create-menu-scheduler",
          "title": "How to Create Menu Scheduler",
          "description": "Schedule when specific menu items or categories are available for ordering.",
          "tags": [
            "menu",
            "scheduler",
            "availability"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Create_Menu_Scheduler__GQqDdRD8Scyfevw_pnGkqQ",
          "sections": [
            {
              "title": "Overview",
              "text": "The Menu Scheduler lets you control when certain items appear on your menu — perfect for breakfast, lunch, dinner, or special promotions."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu Scheduler",
                      "text": "Navigate to **Menu → Scheduler** in the FeedMe Portal."
                    },
                    {
                      "title": "Create New Schedule",
                      "text": "Click **\"+ New Schedule\"**. Set the schedule name, days of the week, and time range."
                    },
                    {
                      "title": "Assign Menu Items",
                      "text": "Select which products or categories should follow this schedule. Items will only be visible during the scheduled time."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "create-catalog",
          "title": "How to Create Catalog",
          "description": "Organize your menu items into catalogs for better structure and presentation.",
          "tags": [
            "menu",
            "catalog",
            "organize"
          ],
          "scribeEmbed": "https://scribehow.com/embed/How_to_Create_Catalog__fi13bbz8SluIDFbXubHJyQ",
          "sections": [
            {
              "title": "Overview",
              "text": "Catalogs help you organize your menu into logical groups, making it easier for customers to browse and order."
            },
            {
              "title": "Steps",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Navigate to Catalog",
                      "text": "Go to **Menu → Catalog** in the portal sidebar."
                    },
                    {
                      "title": "Create New Catalog",
                      "text": "Click **\"+ Create Catalog\"**. Enter a name, description, and optionally upload a cover image."
                    },
                    {
                      "title": "Add Products",
                      "text": "Drag and drop or select products to include in this catalog. Arrange them in your preferred display order."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "print-route-setup",
          "title": "Print Route: Print Each Item at the Right Printer (Department)",
          "description": "Create print routes (departments) such as Kitchen and Bar in FeedMe Portal, link products to them, then choose which departments each POS printer prints.",
          "tags": [
            "print route",
            "department",
            "printer",
            "kitchen printer",
            "bar printer",
            "order slip",
            "kitchen chit",
            "routing",
            "linked routes",
            "customize department",
            "print order",
            "pos v7"
          ],
          "icon": "🖨️",
          "intro": "**What it is:** a **print route** (the POS calls it a **department**) decides which printer prints each item. For example, food prints in the **Kitchen** and drinks print at the **Bar**.\n\n**How it works:**\n1. In **FeedMe Portal**, create the routes and link the products to each route.\n2. **Publish** the menu so the POS gets the change.\n3. On the **POS**, set each printer to print only its department.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create a Print Route",
              "subtitle": "FeedMe Portal → Menu → Print route",
              "icon": "➕",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Print route",
                      "text": "In FeedMe Portal open **Menu**, then **Print route** on the left. You see your routes and how many products each one has. Click **Add route**.",
                      "images": [
                        "img/portal-ops/pr-01-print-route.webp"
                      ]
                    },
                    {
                      "title": "Name the route",
                      "text": "Type the **Route name**, e.g. *Drinks*, *Bar* or *Kitchen*. Then click **Link product**.",
                      "images": [
                        "img/portal-ops/pr-02-add-route.webp"
                      ]
                    },
                    {
                      "title": "Link the products",
                      "text": "1. Search or open a category.\n2. Tick every product that should print on this route.\n3. Click **Confirm**, then **Add**.",
                      "images": [
                        "img/portal-ops/pr-03-link-product.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Change a Route",
              "subtitle": "Add or remove products",
              "icon": "✏️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Edit the route",
                      "text": "Click a route in the list. Click **Link product** to add or remove products (or the bin icon next to a product), then click **Update**.",
                      "images": [
                        "img/portal-ops/pr-04-route-edit.webp"
                      ]
                    },
                    {
                      "title": "Or from the product",
                      "text": "You can also set it on each product: in **Menu → Products**, edit the product and tick its **Linked routes** under *Printing and kitchen*.",
                      "images": [
                        "img/product-guide/pe-05-printing.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Publish the Menu",
              "subtitle": "So the POS gets the routes",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "Open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right).",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS only gets new or changed routes after you **Publish**."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Choose the Departments on Each POS Printer",
              "subtitle": "POS → Setting → Printer",
              "icon": "🧾",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Setting on the POS",
                      "text": "On the POS, tap the **menu** button (bottom left), then **Setting**.",
                      "images": [
                        "img/portal-ops/pr-05-pos-setting.webp"
                      ]
                    },
                    {
                      "title": "Open the Printer settings",
                      "text": "Tap the group button at the bottom and choose **Printer**.",
                      "images": [
                        "img/portal-ops/pr-06-pos-printer-group.webp"
                      ]
                    },
                    {
                      "title": "Pick the printer",
                      "text": "Tap the printer you want to set, e.g. *Kitchen*.",
                      "images": [
                        "img/portal-ops/pr-07-pos-printer-list.webp"
                      ]
                    },
                    {
                      "title": "Print only its departments",
                      "text": "1. Under **Config**, tick **Print order**.\n2. Under **Select Item to print**, choose **Customize Department**, tap the **departments** link next to it and tick this printer's departments, e.g. *Kitchen*.\n3. Optional: **Filter Item to print** can print takeaway or dine-in items only.\n4. Tap **Test print** (top right) to check the printer.\n\n> Do this on every printer: the kitchen printer prints *Kitchen*, the bar printer prints *Bar*. With **All**, the printer prints every item.\n\n> Departments not in the list? Check that you published the menu (Step 3).",
                      "images": [
                        "img/portal-ops/pr-08-pos-department.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "menu-scheduler-guide",
          "title": "Menu Scheduler: Sell Items Only at Certain Times",
          "description": "Create a schedule (e.g. Lunch Set, weekdays 10am to 3pm), link the products to it and publish, so those items are only available at those times.",
          "tags": [
            "scheduler",
            "menu scheduler",
            "time",
            "lunch set",
            "breakfast",
            "happy hour menu",
            "availability",
            "weekdays",
            "menu time",
            "jadual"
          ],
          "icon": "⏰",
          "intro": "**What it is:** a schedule decides **when** products can be ordered, e.g. a *Lunch Set* only on weekdays from 10am to 3pm, or a breakfast menu in the morning.\n\n**How it works:**\n1. Add a schedule with its days and time.\n2. Link the products to it.\n3. **Publish** the menu.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Scheduler",
              "subtitle": "FeedMe Portal → Menu → Scheduler",
              "icon": "📅",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Your schedules",
                      "text": "In FeedMe Portal open **Menu**, then **Scheduler** on the left. Each schedule shows its days (**Repeat**), time (**Period**) and how many products are linked. Click **Add scheduler**.",
                      "images": [
                        "img/portal-ops/ms-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Set the Days and Time",
              "subtitle": "Name, Daily or Weekly, time period",
              "icon": "🕒",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Fill in the schedule",
                      "text": "1. **Scheduler name**, e.g. *Lunch Set*.\n2. **Availability:** **Daily**, or **Weekly** and tick the days (e.g. Monday to Friday).\n3. **Active period:** **All day**, or **Custom period** and set the start and end time. **Add period** adds a second time slot.\n4. Click **Link product**.",
                      "images": [
                        "img/portal-ops/ms-02-add.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Link the Products",
              "subtitle": "Tick the items for this time",
              "icon": "🔗",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the products",
                      "text": "1. Search or open a category.\n2. Tick the products that follow this schedule.\n3. Click **Confirm**, then **Add**.\n\n> To change a schedule later, click it in the list. The bin icon deletes it.",
                      "images": [
                        "img/portal-ops/ms-03-link.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Publish the Menu",
              "subtitle": "So the POS and ordering apps get it",
              "icon": "🚀",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Menu → Publish and click \"Publish\"",
                      "text": "Open **Publish** on the left menu. Click **Publish** on the outlet's row, or **Publish all** (top right).",
                      "images": [
                        "img/product-guide/pg-18-publish.webp"
                      ],
                      "note": "The POS and ordering apps only get your change after you **Publish**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "menu-preview-setting",
          "title": "Preview the Menu & Menu Settings (Tax, Price Groups, Member Pricing)",
          "description": "See your saved menu as customers will on phone, tablet or kiosk, and set menu-wide settings: tax calculation, group product tax, online stock limit, price groups, member pricing and rule groups.",
          "tags": [
            "preview",
            "menu preview",
            "menu setting",
            "tax",
            "sst inclusive",
            "tax calculation",
            "price group",
            "member pricing",
            "member price",
            "rule group",
            "online stock limit",
            "threshold"
          ],
          "icon": "👁️",
          "intro": "**Preview** shows your saved menu the way customers will see it, before you publish. **Menu setting** holds the settings that apply to the whole menu.",
          "sections": [
            {
              "style": "accordion",
              "title": "Preview the Menu",
              "subtitle": "Menu → Preview",
              "icon": "👁️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose what to preview",
                      "text": "Open **Menu → Preview**.\n1. Choose the **outlet**, **catalog** and **scheduler**.\n2. Choose the **menu language**.\n3. Choose **Phone**, **Tablet** or **Kiosk**.\n\nThe preview shows your **saved** menu. Customers keep the published menu until you **Publish**.\n\n> The preview does not show stock or sold-out status, promotions and member prices, tax and service charge, or the delivery apps' own layout.",
                      "images": [
                        "img/portal-ops/mp-01-preview.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Menu Configuration: Tax and Online Stock",
              "subtitle": "Menu → Menu setting",
              "icon": "🧮",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set and Save",
                      "text": "Open **Menu → Menu setting**. On the **Menu configuration** tab:\n1. **Tax calculation:** **Automatic** = prices are tax exclusive, and orders through a delivery company automatically become tax inclusive. **Manual** = set your own tax calculation for this catalog, e.g. tick **SST inclusive**.\n2. **Group product tax:** off = items picked from a product's groups (including add-ons) use the main product's tax. On = each uses its own tax.\n3. **Product threshold for online orders:** when stock reaches or drops below this number, the product is prompted to be removed from online ordering.\n4. Click **Save**.",
                      "images": [
                        "img/portal-ops/mset-01-config.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Price Group, Member Pricing & Rule Groups",
              "subtitle": "The other tabs of Menu setting",
              "icon": "🏷️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Price group",
                      "text": "**Price group** sets different price groups for your products and links them to catalogs. Click **Add price group**.",
                      "images": [
                        "img/portal-ops/mset-02-price-group.webp"
                      ]
                    },
                    {
                      "title": "Member pricing",
                      "text": "**Member pricing** creates member tiers. Tiers you add here appear in each product's settings, so you can give members their own price. Click **Add member tier**.",
                      "images": [
                        "img/portal-ops/mset-03-member-pricing.webp"
                      ]
                    },
                    {
                      "title": "Link products rule groups",
                      "text": "**Link products rule groups** links products automatically based on outlet and item details. Click **Create rule group**.",
                      "images": [
                        "img/portal-ops/mset-04-rule-groups.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "connect-setup",
      "section": "portal",
      "name": "Connect Setup",
      "icon": "🔗",
      "color": "#4A6CF7",
      "bgColor": "#EBF0FF",
      "description": "Promotions, vouchers, broadcasts, memberships, loyalty programs and reward campaigns.",
      "articles": [
        {
          "id": "connect-overview",
          "title": "FeedMe Connect: What Each Feature Does",
          "description": "FeedMe Connect (CRM) helps you bring customers back: tiers, experience, titles, credit, points, missions, games, promotions, vouchers, broadcasts and more. What each feature does, an example, and which ones need Premium.",
          "tags": [
            "connect",
            "crm",
            "overview",
            "introduction",
            "loyalty",
            "membership",
            "features",
            "premium",
            "tier",
            "experience",
            "title",
            "credit",
            "cashback",
            "point",
            "mission",
            "game",
            "promotion",
            "voucher",
            "broadcast",
            "member",
            "segment",
            "reward cards",
            "referral",
            "store"
          ],
          "icon": "🧭",
          "intro": "**FeedMe Connect** is FeedMe's CRM. It keeps you in touch with your customers and brings them back: membership levels, rewards, discounts and messages, all linked to your FeedMe POS.\n\nOpen it in **FeedMe Portal → apps menu (top left) → Connect**. [Open FeedMe Portal](https://portal.feedme.cc/connect)\n\n> Features marked **(Premium)** need the FeedMe Connect Premium plan. Ask MIPOS if you are not sure which plan you have.",
          "sections": [
            {
              "style": "accordion",
              "title": "Membership: Tiers, Experience and Titles",
              "subtitle": "Member levels, how members move up, and special groups",
              "icon": "🏅",
              "tone": "purple",
              "phases": [
                {
                  "letters": true,
                  "steps": [
                    {
                      "title": "Tier",
                      "text": "Membership levels, e.g. **Silver**, **Gold**, **Platinum**. Each tier has its own benefits (vouchers, discounts, cashback). Members move up **automatically** when their experience reaches the next tier.\n\n**Example:** Silver = welcome voucher · Gold = Gold voucher + cashback · Platinum = Platinum voucher + cashback + birthday voucher.\n\n[Set it up: Membership Tiers & Experience](https://feedme-wiki.mipos.me/?article=loyalty-tier-experience)"
                    },
                    {
                      "title": "Experience",
                      "text": "Points that decide a member's tier. Members earn experience when they spend.\n\n**Example:** RM10 spent = 1 experience · Silver → Gold at 500 · Gold → Platinum at 1,500.\n\n[Set it up: Membership Tiers & Experience](https://feedme-wiki.mipos.me/?article=loyalty-tier-experience)"
                    },
                    {
                      "title": "Title",
                      "text": "A label you give members by hand, e.g. **VIP**, **Staff**, **Manager**. Each title can have its own rewards.\n\n**Example:** \"Staff\" → 50% staff discount · \"VIP\" → early access to promotions.\n\n[Set it up: Title](https://feedme-wiki.mipos.me/?article=loyalty-title)"
                    },
                    {
                      "title": "Member",
                      "text": "Every member in one place: name, contact, tier, experience, credit balance and history. You can export the list and change a member's tier, experience or title by hand.\n\n[See: Members & Segments](https://feedme-wiki.mipos.me/?article=members-segments)"
                    },
                    {
                      "title": "Segments (Premium)",
                      "text": "Groups of members by tier, title or other rules, to send a broadcast or give a promotion to that group only.\n\n**Example:** send a voucher only to your VIP members.\n\n[See: Members & Segments](https://feedme-wiki.mipos.me/?article=members-segments)"
                    },
                    {
                      "title": "Reward Cards (Premium)",
                      "text": "Membership cards with their own card numbers. Members give the card number to the cashier to get their member benefits. You can create cards in bulk and design how they look.\n\n[Set it up: Reward Cards](https://feedme-wiki.mipos.me/?article=reward-cards)"
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Rewards: Credit, Points, Missions and Games",
              "subtitle": "What members earn when they spend, and how they use it",
              "icon": "🎁",
              "tone": "green",
              "phases": [
                {
                  "letters": true,
                  "steps": [
                    {
                      "title": "Credit (Cashback)",
                      "text": "Members get credit back after they pay, and use it on their next bill. You choose how much, and when it expires. Each tier can have a different rate.\n\n**Example:** spend RM100 → get RM10 credit.\n\n[Set it up: Cashback Program](https://feedme-wiki.mipos.me/?article=loyalty-cashback)"
                    },
                    {
                      "title": "Point (Premium)",
                      "text": "Members earn points when they spend and swap them for a voucher or credit in your Store.\n\n**Example:** 1 point for every RM1 spent · swap 100 points for a free drink.\n\n[Set it up: Point Program](https://feedme-wiki.mipos.me/?article=loyalty-point-program) · [Points Redeem](https://feedme-wiki.mipos.me/?article=loyalty-points-redeem)"
                    },
                    {
                      "title": "Mission",
                      "text": "A stamp card: members collect stamps when they spend and get rewards along the way.\n\n**Example:** \"Coffee Lover\" card with 10 stamps: 4 stamps → 10% voucher · 8 stamps → 50% voucher · 10 stamps → 1 free drink.\n\n[Set it up: Mission](https://feedme-wiki.mipos.me/?article=loyalty-mission)"
                    },
                    {
                      "title": "Game (Premium)",
                      "text": "Spin & Win: members earn tokens when they spend and spin a wheel for a voucher or credit.\n\n**Example:** spin the wheel → win an RM50 voucher.\n\n[Set it up: Spin & Win Game](https://feedme-wiki.mipos.me/?article=loyalty-spin-win)"
                    },
                    {
                      "title": "Store",
                      "text": "Members buy credit or vouchers with money, or swap points for them.\n\n**Example:** buy credit with money · swap 500 points for RM100 credit.\n\n[Set it up: Store](https://feedme-wiki.mipos.me/?article=connect-store)"
                    },
                    {
                      "title": "Referral (Premium)",
                      "text": "Members share their own link to invite friends. The member, the friend, or both get a reward.\n\n**Example:** invite 1 friend → both get a 10% voucher.\n\n[Set it up: Referral Program](https://feedme-wiki.mipos.me/?article=referral-program)"
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Discounts and Messages",
              "subtitle": "Promotions, vouchers and broadcasts",
              "icon": "📣",
              "tone": "blue",
              "phases": [
                {
                  "letters": true,
                  "steps": [
                    {
                      "title": "Promotion",
                      "text": "A discount that applies by itself (or when the cashier picks it), for everyone or for some members only: bill discounts, item discounts, Buy 1 Free 1, happy hours.\n\n**Example:** Gold members 20% off food (10–30 Nov) · everyone: free drink with orders above RM100.\n\n[Set it up: Promotion](https://feedme-wiki.mipos.me/?article=promotion-campaign)"
                    },
                    {
                      "title": "Voucher",
                      "text": "A discount a member owns and uses once (or a few times): welcome vouchers, spend-and-get, voucher codes and claim links. You set the limits and expiry.\n\n**Example:** RM50 off with min. spend RM500, valid 7 days.\n\n[Set it up: Voucher](https://feedme-wiki.mipos.me/?article=voucher-campaign)"
                    },
                    {
                      "title": "Broadcast",
                      "text": "Send members an SMS, email or app message, now or at a set time, to everyone or to a tier, title or segment.\n\n**Example:** \"Hi Gold members! Enjoy 20% off this weekend only 🎉\" · \"Your voucher expires soon!\"\n\n[Set it up: Broadcast](https://feedme-wiki.mipos.me/?article=broadcast-campaign)"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "promotion-campaign",
          "title": "Promotion: Bill Discount, Item Discount & Buy 1 Free 1",
          "description": "Create a promotion in FeedMe Connect: RM or % off the whole bill, % or RM off chosen items, or Buy 1 Free 1, with min spend, days and times (e.g. Monday to Friday), outlets and auto apply at the POS.",
          "tags": [
            "connect",
            "promotion",
            "campaign",
            "discount",
            "bill discount",
            "auto apply",
            "min spend",
            "happy hour",
            "weekday",
            "percent",
            "item discount",
            "buy 1 free 1",
            "b1f1",
            "buy x get y",
            "combo",
            "product discount",
            "free item",
            "PWP",
            "purchase with purchase"
          ],
          "icon": "🏷️",
          "intro": "A **promotion** is a discount the POS gives at checkout. Customers do not need a code or a membership. Promotions are made in **FeedMe Portal → Connect → Campaign → Promotion**.\n\n**Examples in this guide:**\n- **Bill discount**: *Weekday Lunch 10% Off*: 10% off the whole bill when the customer spends **RM30** or more, **Monday to Friday**, given by the POS automatically.\n- **Item discount**: *Chicken 20% Off*: 20% off every dish in the *Chicken* category.\n- **Buy 1 Free 1**: buy 1 *Crispy Chicken Wings*, get 1 free.\n\n**A promotion starts working as soon as you click Submit**, so check every setting first.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Promotion Page",
              "subtitle": "Connect → Campaign → Promotion",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Promotion\"",
                      "text": "Open the apps menu at the top left and choose **Connect**. In the left menu, click **Campaign → Promotion**.\n\n1. **Promotion**: your promotions, with their dates, status and a short summary.\n2. **Create campaign**: make a new promotion.\n3. **Force sync** sends all promotions to your POS again. **Queue** shows what is still waiting to be sent.\n4. Click a promotion's **name** to change it.\n5. The icons on the right: **report**, **copy** (start a new promotion from this one) and **delete**.",
                      "images": [
                        "img/connect-promotion/pr-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: General Information",
              "subtitle": "Name, dates and trigger",
              "icon": "✏️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Create campaign\", then \"Custom Campaign\"",
                      "text": "1. **Templates** such as **Member only promotion** or **Birthday discount** fill in some settings for you.\n2. Click **Custom Campaign** to start from a blank form. This guide uses a blank form.",
                      "images": [
                        "img/connect-promotion/pr-02-templates.webp"
                      ]
                    },
                    {
                      "title": "Fill in the general information, then click \"Next\"",
                      "text": "1. **Campaign name**: e.g. *Weekday Lunch 10% Off* (up to 50 characters). Keep it short and clear: it can show on the receipt.\n2. **Campaign description** (optional): a note for your team, e.g. *10% off the whole bill, Monday to Friday*.\n3. **Start date / End date** (optional): leave them empty to run the promotion with no end. Set an **End date** for a promotion with a last day.\n4. **Trigger**: promotions always use **Making order**: the discount is given when an order is made.\n5. Click **Next**.",
                      "images": [
                        "img/connect-promotion/pr-03-general.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Set the Discount",
              "subtitle": "Bill discount, item discount or Buy 1 Free 1",
              "icon": "💰",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Apply discount\" and choose the campaign type",
                      "text": "Click **+ Apply discount** and open **Campaign type**. Choose the kind of discount, then follow **A**, **B** or **C** below:\n- **Bill discount**: money off the whole bill (**A**).\n- **Item discount**: % or RM off chosen items (**B**).\n- **Buy X get Y**: e.g. Buy 1 Free 1, or **PWP** (Purchase With Purchase): buy X at the normal price, get Y at a special price (**C**).",
                      "images": [
                        "img/connect-promotion/pr-04-types.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "A",
                  "title": "Bill discount: RM or % off the whole bill",
                  "steps": [
                    {
                      "title": "Set the amount and auto apply",
                      "text": "1. **Campaign type**: **Bill discount**.\n2. **Discount type**: **Amount** for RM off (e.g. RM5), or **Percent** for % off (e.g. 10%).\n3. **Discount amount**: e.g. **10** for 10%.\n4. **Auto apply**: turn it on so the POS gives the discount **by itself** when the bill qualifies (POS v4.1 or above). Leave it off if the cashier should choose the promotion on the POS.",
                      "note": "Leave the number box under **Auto apply** as it is (**0**).",
                      "images": [
                        "img/connect-promotion/pr-05-bill.webp"
                      ]
                    },
                    {
                      "title": "Optional settings, then click \"Confirm\"",
                      "text": "1. **Min spend**: turn it on and enter the amount, e.g. **30**. The discount only works when the bill (before discount) reaches this amount. Keep **On: Bill Total (before discount)**. *Selected items* counts only some items and needs POS 7.9.3 or above.\n2. **Capped at** (optional): the most the discount can be, e.g. **RM20**. Useful for a % discount on big bills.\n3. **Available for mobile**: turn it on to also give the discount on **QR order**, **Pickup** and **Delivery** orders. Untick any you don't want. Leave it off for POS orders only.\n4. Click **Confirm**.",
                      "images": [
                        "img/connect-promotion/pr-06-settings.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "B",
                  "title": "Item discount: % or RM off some items",
                  "steps": [
                    {
                      "title": "Choose \"Item discount\" and click \"Select item\"",
                      "text": "1. **Campaign type**: choose **Item discount**.\n2. **Select product**: click **Select item** to choose the products.",
                      "images": [
                        "img/connect-promotion/pi-01-type.webp"
                      ]
                    },
                    {
                      "title": "Tick the items, then click \"Confirm\"",
                      "text": "1. **Search** to find an item quickly.\n2. Tick a **category** to select all of its items.\n3. Or tick **single items** only.\n4. Click **Confirm**. The top shows how many products are selected.",
                      "note": "Ticking a category selects the items that are in it **now**. Items you add to the menu later are **not** included: edit the promotion and tick them too. If you delete and re-create an item, choose it again.",
                      "images": [
                        "img/connect-promotion/pi-02-pick.webp"
                      ]
                    },
                    {
                      "title": "Set the discount, then click \"Confirm\"",
                      "text": "1. **Discount type**: **Amount** (RM off each item), **Percent** (% off) or **Fixed price** (the item sells at this price). Then enter the **Discount amount**, e.g. **20** for 20%.\n2. **Auto apply**: turn on so the POS gives the discount by itself (POS v4.1 or above).\n3. **Apply discount to**: **Base item** = the main item (usual). **Topping** = the add-on.\n4. **Max product discount** (optional): the most items that get the discount in one order.\n5. **Exclude addon price** and **Required add-on** (POS 4.1 or above) change how add-ons count. Leave them off unless you need them.\n6. **Min spend**, **Capped at** and **Available for mobile** work the same as for a bill discount.\n7. Click **Confirm**.",
                      "images": [
                        "img/connect-promotion/pi-03-settings.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "C",
                  "title": "Buy 1 Free 1 (Buy X get Y)",
                  "steps": [
                    {
                      "title": "Choose \"Buy X get Y (same product set)\"",
                      "text": "1. **Campaign type**: **Buy X get Y (same product set)**: the customer buys items from your list and gets another item from the **same** list.\n2. **Select product**: click **Select item** and tick the items, e.g. *Crispy Deep-fried Chicken Wings*.\n3. **Buy X / Get Y**: **1** to **1** = buy 1, get 1.\n4. **Discount type**: **Fixed price** with **Discount amount 0** makes the second item **free**. For *buy 1, get the 2nd at half price*, use **Percent** **50**.\n5. **Max set discount** (optional): the most sets in one order.\n6. Click **Confirm**.",
                      "images": [
                        "img/connect-promotion/pi-04-b1f1.webp"
                      ]
                    },
                    {
                      "title": "Other item deals",
                      "text": "| Campaign type | Use it for |\n|---|---|\n| **Buy X get Y (different product set)** | Buy from one list, get an item from another list, e.g. buy a main, get a free drink. Choose **Select product X** and **Select product Y** |\n| **Combo** | A deal when the customer buys from each group, e.g. 1 main + 1 drink. Add a group for each part and set **Min. purchase** |\n| **Use different price** | The items use another of their prices from your menu (POS v7.12.18 or above) |\n\n- **Buy X get Y (mixed product)**: X and Y can be the same or different items. You choose whether the **cheapest** or the **most expensive** item is discounted first.\n- **Payment**: money off the payment (Amount only). The customer shows the **voucher QR** to the cashier to scan.\n\nAsk MIPOS support before you use these two."
                    }
                  ]
                },
                {
                  "title": "Then",
                  "steps": [
                    {
                      "title": "Check the discount, then click \"Next\"",
                      "text": "1. Your discount shows here, e.g. *Bill Discount: 10% discount with min spend RM30*. Click the bin to remove it and set it again.\n2. **Promotion Image** (optional): a picture for the promotion (best size 950 × 600 px).\n3. The **Campaign summary** on the right shows your settings so far.\n4. Click **Next**.",
                      "images": [
                        "img/connect-promotion/pr-07-discount.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Days, Times, Customers and Outlets",
              "subtitle": "Terms and conditions",
              "icon": "📅",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose when the promotion works",
                      "text": "Under **Time limitation**:\n- **All time**: every day, all day.\n- **Custom date/time**: only on some days or hours. Click **+ Add condition** and pick a rule.\n\n| Rule | Use it for |\n|---|---|\n| **Weekly** | Some days of the week, e.g. Monday to Friday |\n| **Specific time range** or **Happy hour** | Some hours of the day. *Happy hour* starts as 9:00 PM to 11:59 PM: change it to your hours |\n| **Specific date** or **Monthly** | Some dates |\n| **Weekday special**, **Weekend special**, **Christmas** … | Ready-made rules you can change |",
                      "note": "Day and time rules need **POS v7.7.4 or above**. The portal shows this warning after you add a rule.",
                      "images": [
                        "img/connect-promotion/pr-08-rules.webp"
                      ]
                    },
                    {
                      "title": "Example: Monday to Friday",
                      "text": "Choose **Weekly**. Tick **M T W T F** and untick **S** (Sunday). Check the line at the top, e.g. *Every week on Monday, Tuesday, Wednesday, Thursday, Friday*, then click **Save**.",
                      "images": [
                        "img/connect-promotion/pr-09-weekly.webp"
                      ]
                    },
                    {
                      "title": "Choose the customers and outlets, then click \"Submit\"",
                      "text": "1. Your rule shows under **When**. Click **+ Add condition** again to add another rule, e.g. a time range for lunch hours.\n2. **Target audience**: **All audience** = every customer. **Member segment** (Premium) and **Custom audience** give it to some members only.\n3. **Game configuration**: leave **Enable game** off. It only works on a POS with a **customer screen (dual screen)**: the staff and the customer play a game, and if the customer wins, a special promotion is applied. If you turn it on, turn **Available for mobile** off.\n4. **Location**: choose the outlets. **All locations** also includes outlets you add later.\n5. Click **Submit** to save. The promotion starts at once, or on its **Start date**.",
                      "images": [
                        "img/connect-promotion/pr-10-terms.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "After You Submit",
              "subtitle": "Check it on the POS, change it or stop it",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Check it on the POS",
                      "text": "The promotion is sent to your POS by itself. If it does not show after a few minutes, click **Force sync** on the Promotion page and check **Queue**.\n\nMake a test order on the POS:\n- **Bill discount**: with **Auto apply** on, the discount appears by itself when the bill reaches the min spend, on the days you chose. With it off, the cashier chooses the promotion on the POS.\n- **Item discount**: each chosen item shows the discount.\n- **Buy 1 Free 1**: add **2** of the item. The second one should become free.\n\nIf nothing changes, check that the day, time and outlet rules in **Step 3** match your test."
                    },
                    {
                      "title": "Change, copy or stop a promotion",
                      "text": "- **Change**: click its name on the Promotion page, make the change, then click **Save** at the top right.\n- **Copy**: click the copy icon to start a similar promotion quickly.\n- **Stop**: there is no on/off switch. Set an **End date**, or click the bin to delete it. Deleted promotions can be brought back from **Connect → Bin**."
                    },
                    {
                      "title": "Good to know",
                      "text": "! - Bill and item discounts are taken **before tax**: SST and service charge are worked out on the discounted bill. A **Payment** discount comes off the payment, so tax and service charge stay on the full bill.\n! - On the POS, a promotion covers **dine-in and takeaway** orders alike. Use **Available for mobile** for QR, pickup and delivery orders.\n! - If you delete or re-create a menu item, check the promotions that use it."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "voucher-campaign",
          "title": "Voucher: Spend & Get, Welcome, Voucher Code & Claim Link",
          "description": "Create a voucher in FeedMe Connect that members collect and use later: spend & get (e.g. spend RM50, get RM5), welcome or birthday vouchers, or a voucher code / claim link you share or send (Simple claim).",
          "tags": [
            "connect",
            "voucher",
            "campaign",
            "spend and get",
            "welcome voucher",
            "birthday voucher",
            "reward",
            "member",
            "expiry",
            "voucher code",
            "promo code",
            "claim link",
            "simple claim",
            "share",
            "send voucher"
          ],
          "icon": "🎟️",
          "intro": "A **voucher** is a reward a **member** collects and uses on a later bill. A **promotion** is a discount for everyone at checkout: see [Promotion](https://feedme-wiki.mipos.me/?article=promotion-campaign). Vouchers are made in **FeedMe Portal → Connect → Campaign → Voucher**.\n\n**Examples in this guide:**\n- *Spend RM50 Get RM5*: a member who spends **RM50** gets an **RM5 OFF** voucher for a later visit, valid **30 days**, once per member (trigger **Bill complete**).\n- *Welcome RM5 Code*: an **RM5 OFF** voucher customers claim with the code **WELCOME5** or a link (trigger **Simple claim**).",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Voucher Page",
              "subtitle": "Connect → Campaign → Voucher",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Voucher\"",
                      "text": "Open the apps menu at the top left, choose **Connect**, then click **Campaign → Voucher**.\n\n1. **Voucher**: your vouchers.\n2. **Create campaign**: make a new voucher.\n3. **Quota** is the most vouchers that can be given out. **Claimed** is how many have been collected.\n4. The icons: **report**, **👁** (**Collections**: the voucher's codes and who claimed them) and **⋮** (Share, Send, Duplicate, Remove).",
                      "images": [
                        "img/connect-voucher/vo-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Name and Trigger",
              "subtitle": "When does the member get the voucher?",
              "icon": "✏️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Create campaign\", then a template or \"Custom Campaign\"",
                      "text": "Templates such as **Spend and get voucher**, **Welcome voucher** or the **birthday** voucher fill in some settings for you. Click **Custom Campaign** for a blank form (used in this guide).",
                      "images": [
                        "img/connect-voucher/vo-02-templates.webp"
                      ]
                    },
                    {
                      "title": "Name it and choose the trigger, then click \"Next\"",
                      "text": "1. **Campaign name**: e.g. *Spend RM50 Get RM5*.\n2. **Start date / End date** (optional): the period when members can get the voucher.\n3. **Trigger**: when the member gets the voucher. This guide uses **Bill complete**.\n4. Click **Next**.\n\n| Trigger | The member gets the voucher when … |\n|---|---|\n| **Bill complete** | they finish a bill. You can set a minimum spend in Step 3 |\n| **Feedback** | they give feedback |\n| **Member joined** | they join your membership (welcome voucher) |\n| **Tier upgrade** | they move up a membership tier |\n| **Schedule** | on a date or time you set, e.g. every month |\n| **Simple claim** | they claim it with a code or a link, or you send it to them (see the next step) |",
                      "images": [
                        "img/connect-voucher/vo-03-trigger.webp"
                      ]
                    },
                    {
                      "title": "Voucher code or claim link? Choose \"Simple claim\"",
                      "text": "Use **Simple claim** when **you** hand out the voucher: a code on a poster, a link on social media, or sending it to chosen members. Example: *Welcome RM5 Code*.\n\nEnter the **Campaign name**, choose **Simple claim**, then click **Next**. Then carry on with **Step 2** and **Step 3** below.",
                      "images": [
                        "img/connect-voucher/vc-01-trigger.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Discount and Voucher Details",
              "subtitle": "What the voucher gives",
              "icon": "💰",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set the discount and name the voucher, then click \"Next\"",
                      "text": "1. Click **+ Apply discount** and set what the voucher gives:\n- **Campaign type**: **Bill discount** (the whole bill), **Item discount** (chosen items) or **Buy X get Y** (e.g. Buy 1 Free 1).\n- **Discount type**: **Amount** (RM off), **Percent** (% off) or **Fixed price** (the item sells at this price).\n- **Discount amount**: e.g. **Bill discount**, **Amount**, **5** = RM5 off.\n- **Min spend** (optional): the bill needed to use the voucher.\n\nClick **Confirm**.\n2. **Voucher name**: what the member sees, e.g. *RM5 OFF*.\n3. **Voucher description** (optional): e.g. *RM5 off your next bill*.\n4. **Voucher image** (optional).\n5. Click **Next**.",
                      "images": [
                        "img/connect-voucher/vo-04-discount.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Spending Rule, Limits and Expiry",
              "subtitle": "Terms and conditions",
              "icon": "📅",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add the minimum spend to get the voucher",
                      "text": "**Spending criteria** shows for the **Bill complete** trigger. Click **+ Add condition → Minimum spend**, enter **50**, then click **Save**. Only bills of **RM50 or more** give the voucher.\n\n**Time limitation**: **All time**, or **Custom date/time** (only on some days or hours).\n\n**Target audience**: **All audience**, a **Member segment**, or a **Custom audience** (e.g. only *Member Tier 2*). For a **Simple claim** voucher there is no spending rule: set the limits below, e.g. **Max distribute 100** for the first 100 people.",
                      "images": [
                        "img/connect-voucher/vo-05-criteria.webp"
                      ]
                    },
                    {
                      "title": "Set the limits and expiry, then click \"Next\"",
                      "text": "1. **Max per user**: how many of this voucher one member can get, e.g. **1**. Leave it empty for no limit.\n2. **Max distribute**: the most vouchers given out in total. Leave it empty for no limit.\n3. **Usage count**: how many times each voucher can be used, usually **1**. With more than 1 use you can also set a waiting time (cooldown, in minutes) between uses.\n4. **Validity option**: keep **Custom**, turn on **Expires** and set **Expire After (days)**, e.g. **30** = the voucher ends 30 days after the member gets it. Or choose **Date range** for a fixed start and end date.\n5. **Enable transfer**: leave it off. It lets members pass the voucher to someone else.\n6. Click **Next**.",
                      "images": [
                        "img/connect-voucher/vo-06-usage.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Outlets, Code and Message",
              "subtitle": "Configuration",
              "icon": "🏪",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose the outlets, then click \"Submit\"",
                      "text": "1. **Location**: the outlets where the voucher can be used. At other outlets the voucher does not show on the POS or the ordering page, and typing its code shows **Failed Claim**.\n2. **Send notification**: sends the member a message when they get the voucher. Messages **cost credits** (see **Broadcast**), so leave it off unless you have credits.\n3. Click **Submit** to save. The voucher starts working at once.",
                      "images": [
                        "img/connect-voucher/vo-07-config.webp"
                      ]
                    },
                    {
                      "title": "Simple claim only: enter the voucher code",
                      "text": "Under **Redemption**:\n\n1. **Code** (optional): e.g. **WELCOME5**. Use up to 15 letters and numbers, with no spaces. Each voucher needs its own code.\n2. Leave **Send notification** off.\n3. Click **Submit**.",
                      "note": "Try the code yourself before you put it on a poster or social media.",
                      "images": [
                        "img/connect-voucher/vc-02-code.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Simple Claim: More Codes, Share or Send",
              "subtitle": "From the Voucher page: 👁 and ⋮",
              "icon": "📣",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "More than one code for the same voucher",
                      "text": "After you **Submit**, add the extra codes in the voucher's **Collections**:\n1. On the **Voucher** page, click the **👁** on your Simple claim voucher.\n2. **Collections** lists the codes of this voucher. Click **Create collection**.\n3. **Code type**: choose **Custom code** and type the codes, **one code per row**. (**Bulk codes** makes unique codes for you instead: enter the **Number of code**.)\n4. Click **Save**.",
                      "images": [
                        "img/connect-voucher/vc-04-eye.webp",
                        "img/connect-voucher/vc-05-collections.webp",
                        "img/connect-voucher/vc-06-custom.webp"
                      ]
                    },
                    {
                      "title": "Use \"Share\" or \"Send\"",
                      "text": "On the **Voucher** page, find your **Simple claim voucher** and click **⋮**:\n\n- **Share**: copies the voucher link. Paste it in WhatsApp, Facebook or Instagram. Customers open the link to collect the voucher; they sign in as a member.\n- **Send**: choose members to give the voucher to straight away.\n- **Duplicate** / **Remove**: copy or delete the voucher.",
                      "note": "**Send** gives the voucher to real members at once. Check the discount, limits and expiry first.",
                      "images": [
                        "img/connect-voucher/vc-03-menu.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change, Copy or Stop a Voucher",
              "subtitle": "From the Voucher page",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Manage your vouchers",
                      "text": "- **Change**: click the voucher's name, make the change, then save. If members already have the voucher, the portal may ask whether to change theirs too.\n- **⋮ → Duplicate**: make a copy to start a similar voucher.\n- **⋮ → Remove**: delete the voucher. It can be brought back from **Connect → Bin**.\n- **Stop giving it out**: set an **End date** in Step 1, or remove it."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "broadcast-campaign",
          "title": "Broadcast: Send an SMS, Email or App Message",
          "description": "Send a message to your members from FeedMe Connect by SMS, email, app inbox, push or WhatsApp: once or repeating, to all or some members, with the cost per message.",
          "tags": [
            "connect",
            "broadcast",
            "sms",
            "email",
            "whatsapp",
            "message",
            "marketing",
            "blast",
            "credit",
            "notification"
          ],
          "icon": "📣",
          "intro": "**Example used in this guide:** **Weekend Promo**: one SMS to all members about a weekend offer.\n\nBroadcasts are made in **FeedMe Portal → Connect → Campaign → Broadcast**.\n\n**Every message costs money** and is paid from your **credit balance**; the price shows under each channel, e.g. **RM0.20 per SMS**. After you click **Submit**, the messages go to **real customers** at the time you set.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Broadcast Page",
              "subtitle": "Connect → Campaign → Broadcast",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Broadcast\" and check your credit",
                      "text": "Open the apps menu at the top left, choose **Connect**, then click **Campaign → Broadcast**.\n\n1. **Broadcast**: your broadcasts. **Dispatched** shows how many messages were sent.\n2. **Credit balance**: the money available for messages.\n3. **Purchase credits**: top up before you send.\n4. **Create campaign**: make a new broadcast.\n5. **Copy** or **delete** a broadcast.",
                      "images": [
                        "img/connect-broadcast/bc-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Name and Send Time",
              "subtitle": "General information",
              "icon": "✏️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Create campaign\", then a template or \"Custom Campaign\"",
                      "text": "Templates: **New product announcement**, **Monthly newsletter**, **Apology for bad feedback** and **Voucher expiry reminder**. Click **Custom Campaign** for a blank form (used in this guide).",
                      "images": [
                        "img/connect-broadcast/bc-02-templates.webp"
                      ]
                    },
                    {
                      "title": "Fill in the name and when to send, then click \"Next\"",
                      "text": "1. **Campaign name**: e.g. *Weekend Promo*.\n2. **Trigger**: **Schedule** sends at the time you set. (**Feedback** sends after a customer gives feedback.)\n3. **Broadcast configuration**: **Fixed** = send once. **Repeating** = send again and again.\n4. **Notify time** and **Notify date**: when to send. Pick a time **in the future**. The line below shows when the next message goes out.\n5. Click **Next**.",
                      "images": [
                        "img/connect-broadcast/bc-03-general.webp"
                      ]
                    },
                    {
                      "title": "For a repeating message",
                      "text": "Choose **Repeating**, click the **Notify date** box, set **Repeat every** (e.g. **1 week**) and click **Apply**. Set an **End date** at the top so it stops one day.",
                      "images": [
                        "img/connect-broadcast/bc-04-repeat.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Who Receives It",
              "subtitle": "Terms and conditions",
              "icon": "👥",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose the audience, then click \"Next\"",
                      "text": "- **All audience**: every member.\n- **Member segment** (Premium) or **Custom audience**: only some members, e.g. members with a birthday this month.\n\nThe fewer people, the lower the cost.",
                      "images": [
                        "img/connect-broadcast/bc-05-audience.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Channel and Message",
              "subtitle": "Configuration",
              "icon": "💬",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose how to send it",
                      "text": "1. **Delivery**: **Try channels in order** = each customer gets **one** message, on the first channel that reaches them. **Send on every channel** = one message **per channel**, so it costs more.\n2. **Primary channel**: e.g. **SMS**, **Email** or **App Inbox**. The price per message shows under each one. **Push notification** needs your own app. **WhatsApp** must be set up first (**Manage WhatsApp Channel**).\n3. **Fallback channels** (optional): another channel to try if the first one does not reach the customer.",
                      "images": [
                        "img/connect-broadcast/bc-06-channels.webp"
                      ]
                    },
                    {
                      "title": "Write the message",
                      "text": "1. Check the cost: **price per message × messages** (the number of people). Make sure your **Credit balance** is enough.\n2. Type your message, e.g. *This weekend only: 10% off your bill at Mipos Cafe. Show this SMS at the counter.*\n3. Click **+** to add member details, e.g. **User name**, **Point Balance** or **Expiring vouchers in 7 days**.\n4. **Preview** shows the message as customers will see it.\n5. For SMS, your **sender prefix** (shop name) is added at the start. **Used** and **Estimation** show the length and how many SMS each message takes (160 characters per SMS). A longer message can cost 2 SMS.",
                      "images": [
                        "img/connect-broadcast/bc-07-message.webp"
                      ]
                    },
                    {
                      "title": "Choose the outlets and click \"Submit\"",
                      "text": "1. **Location**: the outlets this broadcast is for.\n2. Click **Submit**. The messages are sent at the time you set.",
                      "note": "Messages cannot be called back after they are sent. Check the audience, channel, message and time before you click **Submit**.",
                      "images": [
                        "img/connect-broadcast/bc-08-submit.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Things to Know",
              "subtitle": "Cost, credit and stopping a broadcast",
              "icon": "💡",
              "tone": "green",
              "text": "- **Credit**: keep enough credit balance. The portal warns that broadcasts stop running without it.\n- **Stop a scheduled or repeating broadcast**: delete it on the Broadcast page, or set an **End date**.\n- **Vouchers can send messages too**: **Send notification** on a voucher also uses credit."
            }
          ]
        },
        {
          "id": "loyalty-tier-experience",
          "title": "Membership Tiers & Experience: Level Up Your Members",
          "description": "Set up member tiers (e.g. Silver, Gold, Platinum), how members earn experience to move up (e.g. 1 experience for every RM2), and the rewards each tier gets.",
          "tags": [
            "connect",
            "tier",
            "membership tier",
            "member level",
            "level up",
            "experience",
            "exp",
            "xp",
            "silver",
            "gold",
            "platinum",
            "benefit",
            "tier rules",
            "loyalty"
          ],
          "icon": "👑",
          "intro": "**What it is:** members move up **tiers** (e.g. Silver → Gold → Platinum) as they collect **experience** (EXP). You decide:\n- the experience each tier needs, e.g. Tier 1 = 0 to 99, Tier 2 = 100 and above,\n- how members earn experience, e.g. **1 experience for every RM2** spent,\n- the rewards (**benefits**) each tier gets, e.g. a voucher when a member moves up to Gold.\n\nMembers move up by themselves when they reach the experience for the next tier.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Add the Tiers",
              "subtitle": "Connect → Program → Tier",
              "icon": "👑",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The Tier page",
                      "text": "In FeedMe Portal open **Connect → Program → Tier**. Each tier shows its name, how many members it has, its experience range, and its benefits.",
                      "images": [
                        "img/portal-ops/ly-tr-01-tiers.webp"
                      ]
                    },
                    {
                      "title": "Add a tier",
                      "text": "1. Click **Add tier**.\n2. **Tier name**, e.g. *Silver* or *Gold*. **Tier image** is optional (the badge members see).\n3. **Min experience** and **Max experience**: the experience range of this tier. For example:\n- Tier 1: Min **0**, Max **99**\n- Tier 2: Min **100**, Max empty (no limit)\n4. Click **Submit**. Click **Add tier** again for each level.",
                      "note": "A new tier must start above the highest tier you already have. If the number is too low, the form shows the lowest number you can use.",
                      "images": [
                        "img/portal-ops/ly-tr-02-create.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Give Each Tier a Benefit",
              "subtitle": "Add benefit",
              "icon": "🎁",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Pick the benefit",
                      "text": "Click **Add benefit** on a tier and pick the type:\n- **Promotion**: a discount for this tier, e.g. 10% off for Gold members.\n- **Voucher**: e.g. a voucher the member gets when they move up to this tier.\n- **Experience**, **Point** (Premium), **Game** (Premium) or **Credit**.\n\nThe setup of that reward opens. For a **Voucher**:\n1. Name it and choose the **Trigger**: **Tier upgrade** = the member gets it when they move up to this tier.\n2. Click **Apply discount** and set what it gives, e.g. **Bill discount**, **Amount**, **5** = RM5 off, then **Confirm**.\n3. Set the voucher name, limits and expiry, then click **Submit**.\n\nThe reward then shows in the tier's list, e.g. *Tier 2 Voucher: Receive Voucher when member tier upgraded*.",
                      "images": [
                        "img/portal-ops/ly-tr-03-benefit.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Set How Members Earn Experience",
              "subtitle": "Connect → Program → Experience",
              "icon": "⭐",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Create the experience program",
                      "text": "Open **Connect → Program → Experience** and click **Create experience program**.",
                      "images": [
                        "img/portal-ops/ly-ex-01-list.webp"
                      ]
                    },
                    {
                      "title": "Pick \"Spend and gain experience\"",
                      "text": "**Spend and gain experience** gives experience on every bill (the usual choice). Other templates: **Feedback completion experience** and **Welcome experience** (for new members). Click **Start**.",
                      "images": [
                        "img/portal-ops/ly-ex-02-types.webp"
                      ]
                    },
                    {
                      "title": "Name and rules",
                      "text": "1. **General information**: type the **Campaign name**. **Description**, **Start date** and **End date** are optional: no dates = always on. Click **Next**.\n2. **Terms and conditions**:\n- **Time limitation**: **All time**, or **Custom date/time** to limit when it works.\n- **Spending criteria**: the **Min Spend** a bill needs to earn experience. **Add condition** adds more rules, e.g. *Bill amount is more than RM20*.\n- **Target audience**: **All audience**, a **Member segment**, or a **Custom audience** (e.g. only *Member Tier 2*).\n\nClick **Next**.",
                      "images": [
                        "img/portal-ops/ly-ex-03-general.webp",
                        "img/portal-ops/ly-ex-04-terms.webp"
                      ]
                    },
                    {
                      "title": "How much experience, then \"Submit\"",
                      "text": "1. **Earning type**: **Based on spending**, with **Spending type** → **Amount spent**. The other choices: **Product bought** (Premium) gives experience for each item bought, and **Fixed amount** gives a set amount of experience for specific actions.\n2. **Receive experience(s) … for every Amount spend (RM) …**, e.g. **1** experience for every **RM2**.\n3. **Expires**: experience expires after the days you enter. Turn it off if experience should not expire.\n4. **Location**: the outlets where members earn experience.\n5. **Send notification** (optional): tell members when they get experience.\n6. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-ex-05-config.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Optional: Tier Rules",
              "subtitle": "Drop tiers or take away experience over time",
              "icon": "📏",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Only if you need it",
                      "text": "The **Tier Rules** tab on the Tier page holds rules that change a member's tier or experience over time, e.g. *every year on 1 Jan, drop one tier*. Each rule has **When**, **Who** and **Then**. **New rule** adds one.\n\nMost shops do not need tier rules: leave this empty.",
                      "images": [
                        "img/portal-ops/ly-tr-04-rules.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change One Member by Hand",
              "subtitle": "Loyalty → Member → settings icon",
              "icon": "👤",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Change a member's tier or experience",
                      "text": "1. Open **Connect → Loyalty → Member** and click the member.\n2. In **Member Detail**, click the **settings** icon next to the name.\n3. In **Update member statistics**, change **Member Tier** or **Member Experience**.\n4. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-tl-03-member.webp",
                        "img/portal-ops/ly-tl-04-give.webp"
                      ]
                    },
                    {
                      "title": "Use tiers in campaigns",
                      "text": "Promotions, vouchers, broadcasts and segments can target a tier: under **Target audience**, choose **Custom audience** (or a **Member segment**) with a rule such as *Tier is Member Tier 2*."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "loyalty-title",
          "title": "Title: Give Members a Title (VIP, Staff)",
          "description": "Create titles such as VIP or Staff, add rewards for each title, and give a title to a member by hand.",
          "tags": [
            "connect",
            "title",
            "badge",
            "vip",
            "staff",
            "staff discount",
            "give title",
            "member",
            "loyalty"
          ],
          "icon": "🏷️",
          "intro": "**What it is:** a **title** is a label you give to chosen members by hand, e.g. **VIP** or **Staff**. Each title can have its own rewards, e.g. staff get credit every month. Members do not earn titles by spending: you give them.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Title",
              "subtitle": "Connect → Program → Title",
              "icon": "🏷️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The Title page",
                      "text": "In FeedMe Portal open **Connect → Program → Title**. Each title shows its benefits underneath, e.g. *Staff Credit*.",
                      "images": [
                        "img/portal-ops/ly-tl-01-list.webp"
                      ]
                    },
                    {
                      "title": "Add a title",
                      "text": "1. Click **Add title**.\n2. **Title name**, e.g. *VIP*.\n3. **Title description** and **Title image** are optional.\n4. **Availability**: tick **Internal only** if members should not see this title (e.g. *Staff*).\n5. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-tl-02-create.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Add a Benefit (Optional)",
              "subtitle": "Rewards for this title",
              "icon": "🎁",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add benefit",
                      "text": "Click **Add benefit** on the title and pick the type: **Promotion**, **Voucher**, **Experience**, **Point** (Premium), **Game** (Premium) or **Credit**.\n\nThe setup of that reward opens: fill it in and click **Submit**. The reward then shows under the title. Examples:\n- **Credit**: *Staff Credit*, staff get credit on a schedule.\n- **Promotion**: VIP members get a discount.",
                      "images": [
                        "img/portal-ops/ly-tl-05-benefit.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Give the Title to a Member",
              "subtitle": "Loyalty → Member",
              "icon": "👤",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the member",
                      "text": "Open **Connect → Loyalty → Member** and click the member. In **Member Detail**, click the **settings** icon next to the name.",
                      "images": [
                        "img/portal-ops/ly-tl-03-member.webp"
                      ]
                    },
                    {
                      "title": "Give title, then \"Submit\"",
                      "text": "In **Update member statistics**:\n1. Under **Titles**, click **Give title** and choose the title.\n2. Click **Submit**.\n\nYou can also change the member's **Member Tier**, **Member Experience** or **Card number** here.",
                      "images": [
                        "img/portal-ops/ly-tl-04-give.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Things to Know",
              "subtitle": "Use titles in campaigns",
              "icon": "💡",
              "tone": "green",
              "text": "- Promotions, broadcasts and segments can target a title, e.g. send a message only to *VIP* members. See [Members & Segments](https://feedme-wiki.mipos.me/?article=members-segments) and [Broadcast](https://feedme-wiki.mipos.me/?article=broadcast-campaign).\n- A title stays until you take it off in **Update member statistics**."
            }
          ]
        },
        {
          "id": "loyalty-point-program",
          "title": "Point Program (Premium): Members Earn Points",
          "description": "Members earn points when they spend (e.g. 1 point for every RM1) and use them for rewards in your Store.",
          "tags": [
            "connect",
            "point",
            "points",
            "point program",
            "earn points",
            "reward points",
            "premium",
            "loyalty"
          ],
          "icon": "🪙",
          "intro": "**What it is:** members earn **points** when they spend, e.g. **1 point for every RM1**. They redeem the points for a gift in your **Store**, e.g. 100 points for a free drink (set up in **Step 4**). *Premium feature.*",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Point Program",
              "subtitle": "Connect → Program → Point",
              "icon": "🪙",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Point",
                      "text": "In FeedMe Portal open **Connect → Program → Point** and click **Create point program**.",
                      "images": [
                        "img/portal-ops/ly-pt-01-empty.webp"
                      ]
                    },
                    {
                      "title": "Pick \"Spend and earn points\"",
                      "text": "**Spend and earn points** gives points on every purchase (the usual choice). Other templates: **Feedback completion points** and **Welcome bonus point** (for new members). Click **Start**.",
                      "images": [
                        "img/portal-ops/ly-pt-02-types.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Name and Rules",
              "subtitle": "General information, Terms and conditions",
              "icon": "📝",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Name the program, then click \"Next\"",
                      "text": "1. **Campaign name**, e.g. *Earn points*.\n2. **Campaign description** (optional).\n3. **Start date / End date** (optional): leave them empty to run with no end.\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-pt-04-general.webp"
                      ]
                    },
                    {
                      "title": "Set the rules, then click \"Next\"",
                      "text": "1. **Time limitation**: **All time**, or **Custom date/time** to limit when it works.\n2. **Spending criteria → Min Spend**: the lowest bill that earns points (0 = any bill). **Add condition** adds more rules.\n3. **Target audience**: **All audience**, a **Member segment**, or a **Custom audience** (e.g. only *Member Tier 2*).\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-pt-05-terms.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: How Many Points",
              "subtitle": "Configuration, then Submit",
              "icon": "⚙️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Points per RM, then \"Submit\"",
                      "text": "1. **Earning type**: **Based on spending**, with **Spending type** → **Amount spent**. The other choices: **Product bought** (Premium) gives points for each item bought, and **Fixed amount** gives a set amount of points for specific actions.\n2. **Receive point(s) … for every Amount spend (RM) …**, e.g. **1** point for every **RM1**.\n3. **Expires** (optional): points expire after the days you enter.\n4. **Location**: the outlets where members earn points.\n5. **Send notification** (optional): tell members when they get points.\n6. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-pt-03-config.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Set Up the Redeem Gift in the Store",
              "subtitle": "Connect → Store: what members get for their points",
              "icon": "🎁",
              "tone": "amber",
              "phases": [
                {
                  "label": "1",
                  "title": "Create the gift (Manage reward)",
                  "steps": [
                    {
                      "title": "Open Manage reward",
                      "text": "In FeedMe Portal open **Connect → Store** and click **Manage reward**.",
                      "images": [
                        "img/portal-ops/ly-rd-01-store.webp"
                      ]
                    },
                    {
                      "title": "Create reward → General Reward",
                      "text": "On **Store rewards**, click **Create reward** and choose **General Reward** (a voucher you can edit later).",
                      "images": [
                        "img/portal-ops/ly-rd-02-types.webp"
                      ]
                    },
                    {
                      "title": "Set up the voucher, then \"Submit\"",
                      "text": "1. **Voucher name**, e.g. *Free Drink*. Description and image are optional.\n2. **Discount**: click **Apply discount** and set what the gift gives, then **Confirm**. For example:\n- a free drink: **Item discount**, pick the drink, **Fixed price** **0**,\n- RM5 off: **Bill discount**, **Amount**, **5**.\n3. **Usage configuration**: **Usage count** (how many times it can be used). **Enable transfer** lets members give it to someone else.\n4. **Validity option**: how long the voucher stays valid.\n5. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-rd-03-voucher.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "2",
                  "title": "Put the gift in the Store for points (Add bundle)",
                  "steps": [
                    {
                      "title": "Add bundle",
                      "text": "Back on **Connect → Store**, click **Add bundle** in a category (e.g. *Voucher*). **Add category** (top right) makes a new one.",
                      "images": [
                        "img/portal-ops/ly-rd-04a-addbundle.webp"
                      ]
                    },
                    {
                      "title": "Name, price and points",
                      "text": "1. **Bundle name**, e.g. *Free Drink*, and **Store Category**.\n2. **Bundle image** (optional).\n3. **Bundle price**: the price in RM. **Bundle value** is an original price shown crossed out (leave 0 to hide it).\n4. **Point Needed**: the points a member uses for this bundle, e.g. **100**.",
                      "images": [
                        "img/portal-ops/ly-rd-04-bundle.webp"
                      ]
                    },
                    {
                      "title": "Pick the reward, then \"Add\"",
                      "text": "1. **Credit** (optional): credit the member also gets with this bundle.\n2. **Bundle reward**: tick the reward from Step 1.\n3. **Advanced Setting** (optional): **Internal bundle** hides it in the FeedMe member app, **Hide in POS** hides it in FeedMe POS, **Max purchase per user** and **Max bundle distribution** limit how many can be taken.\n4. Click **Add**.",
                      "images": [
                        "img/portal-ops/ly-rd-05-bundle-reward.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "loyalty-cashback",
          "title": "Cashback Program: Give Credit Back on Every Bill",
          "description": "Members get credit back after they pay (e.g. 1 credit for every RM10) and use it to pay their next bill.",
          "tags": [
            "connect",
            "cashback",
            "credit",
            "credit program",
            "store credit",
            "wallet",
            "rebate",
            "loyalty"
          ],
          "icon": "💰",
          "intro": "**What it is:** members get **credit** back after they pay, e.g. **1 credit for every RM10** spent (1 credit = RM1). Credit is like money in the member's wallet: they use it to pay their next bill, and can pay part of a bill with credit.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Cashback Program",
              "subtitle": "Connect → Program → Credit",
              "icon": "💰",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Credit",
                      "text": "In FeedMe Portal open **Connect → Program → Credit** and click **Create credit program**.",
                      "images": [
                        "img/portal-ops/ly-cb-01-list.webp"
                      ]
                    },
                    {
                      "title": "Pick \"Cashback\"",
                      "text": "Choose **Cashback** and click **Start**. Other credit templates: **Free credit every month**, **Feedback completion credit** and **New member free credit**.",
                      "images": [
                        "img/portal-ops/ly-cb-02-types.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Name and Rules",
              "subtitle": "General information, Terms and conditions",
              "icon": "📝",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Name the program",
                      "text": "Type the **Campaign name**, e.g. *Cashback 10%*. Description and dates are optional. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-cb-03-general.webp"
                      ]
                    },
                    {
                      "title": "Min spend and audience",
                      "text": "1. **Time limitation**: **All time** or **Custom date/time**.\n2. **Spending criteria → Min Spend**: the lowest bill that gets cashback, e.g. **RM20**.\n3. **Target audience**: **All audience**, a **Member segment**, or a **Custom audience**.\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-cb-04-terms.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: How Much Cashback",
              "subtitle": "Configuration, then Submit",
              "icon": "⚙️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Credit per RM, then \"Submit\"",
                      "text": "1. **Earning type**: **Based on spending**, with **Spending type** → **Amount spent**. The other choices: **Product bought** (Premium) gives credit for each item bought, and **Fixed amount** gives a set amount of credit for specific actions.\n2. **Receive credit(s) … for every Amount spend (RM) …**, e.g. **1** credit for every **RM10** (10% cashback).\n3. **Expire After (days)**: the credit expires after these days, e.g. **30**.\n4. **Location**: the outlets where members earn cashback.\n5. **Send notification** (optional): tell members when they get credit.\n6. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-cb-05-config.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Things to Know",
              "subtitle": "See members' credit",
              "icon": "💡",
              "tone": "green",
              "text": "- **Different cashback for each tier** (e.g. Gold 10%, Silver 5%): create one cashback program per tier, and set its **Target audience** to **Custom audience** with that tier.\n- A member's credit balance is in **Loyalty → Member** (open the member).\n- Credit given and used is listed in **Connect → Transaction**: see [Connect Transactions](https://feedme-wiki.mipos.me/?article=connect-transactions).\n- To sell credit (e.g. pay RM20, get 20 credits), use the Store: see [Store: Sell Gift Cards and Credit Bundles](https://feedme-wiki.mipos.me/?article=connect-store)."
            }
          ]
        },
        {
          "id": "loyalty-spin-win",
          "title": "Spin & Win Game (Premium)",
          "description": "Members earn tokens when they spend (e.g. 1 token for every RM50) and spin the Fortune Wheel for a reward from your reward pool.",
          "tags": [
            "connect",
            "game",
            "spin",
            "spin and win",
            "spin & win",
            "fortune wheel",
            "lucky draw",
            "token",
            "premium",
            "loyalty"
          ],
          "icon": "🎡",
          "intro": "**What it is:** members get **tokens** when they spend, e.g. **1 token for every RM50**. Each token is one spin of the **Fortune Wheel** in the member app, and the wheel gives a reward from your **reward pool**. *Premium feature.*",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Game",
              "subtitle": "Connect → Program → Game",
              "icon": "🎡",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Game",
                      "text": "In FeedMe Portal open **Connect → Program → Game** and click **Create game program**.",
                      "images": [
                        "img/portal-ops/ly-gm-01-list.webp"
                      ]
                    },
                    {
                      "title": "Pick \"Spend, Spin & Win\"",
                      "text": "Choose **Spend, Spin & Win** and click **Start**.",
                      "images": [
                        "img/portal-ops/ly-gm-02-types.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Name and Rules",
              "subtitle": "General information, Terms and conditions",
              "icon": "📝",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Name the game, then click \"Next\"",
                      "text": "1. **Campaign name**, e.g. *Spin & Win*.\n2. **Campaign description** (optional).\n3. **Start date / End date** (optional): leave them empty to run with no end.\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-gm-05-general.webp"
                      ]
                    },
                    {
                      "title": "Set the rules, then click \"Next\"",
                      "text": "1. **Time limitation**: **All time**, or **Custom date/time** to limit when it works.\n2. **Spending criteria**: click **Add condition** to add a rule, e.g. a minimum bill amount to earn tokens.\n3. **Target audience**: **All audience**, a **Member segment**, or a **Custom audience** (e.g. only *Member Tier 2*).\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-gm-06-terms.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Tokens and the Wheel",
              "subtitle": "Configuration, Game configuration",
              "icon": "⚙️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tokens per RM",
                      "text": "1. **Earning type**: click **Based on spending** (the form starts on **Fixed amount**, a set number of tokens for specific actions).\n2. **Receive token(s) … for every Amount spend (RM) …**, e.g. **1** token for every **RM50**.\n3. **Expires** (optional): tokens expire after the days you enter.\n4. **Location**: the outlets where members earn tokens.\n5. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-gm-03-config.webp"
                      ]
                    },
                    {
                      "title": "Game type",
                      "text": "Choose **Fortune Wheel** and click **Next**.",
                      "images": [
                        "img/portal-ops/ly-gm-04-type.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: The Reward Pool",
              "subtitle": "What the wheel can give",
              "icon": "🎁",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add the rewards, then \"Submit\"",
                      "text": "1. Click **Add Reward**.\n2. **Reward Type**: what this slot gives, e.g. a voucher. **No Reward** makes a \"try again\" slot.\n3. **Weight**: the chance of this slot. A bigger weight wins more often, e.g. weights **1** and **3** = 25% and 75%. The pool shows each chance as a %.\n4. Click **Confirm**. Add every slot of the wheel.\n5. Click **Submit**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "loyalty-mission",
          "title": "Mission: Stamp Card Program",
          "description": "A digital stamp card: members get a stamp when they spend and rewards at the stamps you choose, e.g. a free drink when the card is full.",
          "tags": [
            "connect",
            "mission",
            "stamp",
            "stamp card",
            "loyalty card",
            "collect stamps",
            "progress",
            "loyalty"
          ],
          "icon": "🎯",
          "intro": "**What it is:** a digital **stamp card**. Members get a stamp when they spend, and rewards at the stamps you choose. For example, a *Coffee stamp card* with 10 stamps:\n- 4 stamps → 10% voucher\n- 8 stamps → 50% voucher\n- 10 stamps (full card) → 1 free drink",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Mission",
              "subtitle": "Connect → Program → Mission",
              "icon": "🎯",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Mission",
                      "text": "In FeedMe Portal open **Connect → Program → Mission** and click **Create mission program**.",
                      "images": [
                        "img/portal-ops/ly-ms-01-list.webp"
                      ]
                    },
                    {
                      "title": "Pick \"Spend and stamp\"",
                      "text": "Choose **Spend and stamp** and click **Start**.",
                      "images": [
                        "img/portal-ops/ly-ms-02-types.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Name, Rules and Outlets",
              "subtitle": "General information, Terms and conditions, Configuration",
              "icon": "📝",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Name the stamp card, then click \"Next\"",
                      "text": "1. **Campaign name**, e.g. *Coffee stamp card*.\n2. **Campaign description** (optional).\n3. **Start date / End date** (optional): leave them empty to run with no end.\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-ms-06-general.webp"
                      ]
                    },
                    {
                      "title": "Set the rules, then click \"Next\"",
                      "text": "1. **Time limitation**: **All time**, or **Custom date/time** to limit when it works.\n2. **Target audience**: **All audience**, a **Member segment**, or a **Custom audience** (e.g. only *Member Tier 2*).\n3. **Spending criteria**: click **Add condition** to add a rule, e.g. a minimum bill amount to earn a stamp.\n4. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-ms-07-terms.webp"
                      ]
                    },
                    {
                      "title": "Choose the outlets, then click \"Next\"",
                      "text": "**Location**: the outlets where members collect stamps. **All locations** also includes outlets you add later. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-ms-08-location.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: The Stamp Card",
              "subtitle": "Mission configuration",
              "icon": "🎫",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Stamps and how to earn them",
                      "text": "1. **Mission Type**: **Stamp** (collect stamps). **Progress** rewards members when their total spending reaches a goal.\n2. **Maximum to collect**: the stamps on a full card, e.g. **10**.\n3. **Earning type**: click **Based on spending** (the form starts on **Fixed amount**, a set number of stamps for specific actions), then **Receive stamp(s) … for every Amount spend (RM) …**, e.g. **1** stamp for every **RM10**.\n4. **Expires** (optional): stamps expire after the days you enter.\n5. **Max per user** (optional): how many times one member can join this mission. Leave empty for unlimited.\n6. Click **Next**.",
                      "images": [
                        "img/portal-ops/ly-ms-03-mission.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Rewards",
              "subtitle": "Reward setup, then Submit",
              "icon": "🎁",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add a reward",
                      "text": "1. Click **Add Reward**.\n2. **Threshold**: the stamp that gives this reward, e.g. **10** for a full card.\n3. **Reward Type**: **Voucher** (e.g. 10% off or a free drink: click **Apply discount** to set it) or **Loyalty** (e.g. credit).\n4. For Loyalty: **Receive reward(s)** (how much) and **Expire After (days)**.\n5. Click **Confirm**.",
                      "images": [
                        "img/portal-ops/ly-ms-04-reward.webp"
                      ]
                    },
                    {
                      "title": "Add more, then \"Submit\"",
                      "text": "Click **Add Reward** again for each reward, e.g. one at stamp 4 and one at stamp 8. **Mission Preview** shows the card members see. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-ms-05-rewards.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "loyalty-points-redeem",
          "title": "Points Redeem: Set Up the Redeem Gift in the Store",
          "description": "Members redeem their points for a gift in your Store, e.g. 100 points = a free drink: set up the redeem gift in Connect → Store (Manage reward, then Add bundle with Point Needed).",
          "tags": [
            "connect",
            "redeem",
            "redeem points",
            "points reward",
            "point redemption",
            "store",
            "bundle",
            "reward",
            "free drink",
            "premium",
            "loyalty"
          ],
          "icon": "🎁",
          "intro": "**What it is:** members redeem their points for a **gift** in your **Store**, e.g. **100 points = a free drink**. The redeem gift is set up in **Connect → Store**, in two parts:\n1. **Manage reward**: create the gift (a voucher).\n2. **Add bundle**: put the gift in the Store and set the **Point Needed**.\n\nMembers earn the points from the [Point Program](https://feedme-wiki.mipos.me/?article=loyalty-point-program). *Points in the Store are a Premium feature.*",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Create the Gift",
              "subtitle": "Connect → Store → Manage reward",
              "icon": "🎟️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Manage reward",
                      "text": "In FeedMe Portal open **Connect → Store** and click **Manage reward**.",
                      "images": [
                        "img/portal-ops/ly-rd-01-store.webp"
                      ]
                    },
                    {
                      "title": "Create reward → General Reward",
                      "text": "On **Store rewards**, click **Create reward** and choose **General Reward** (a voucher you can edit later).",
                      "images": [
                        "img/portal-ops/ly-rd-02-types.webp"
                      ]
                    },
                    {
                      "title": "Set up the voucher, then \"Submit\"",
                      "text": "1. **Voucher name**, e.g. *Free Drink*. Description and image are optional.\n2. **Discount**: click **Apply discount** and set what the gift gives, then **Confirm**. For example:\n- a free drink: **Item discount**, pick the drink, **Fixed price** **0**,\n- RM5 off: **Bill discount**, **Amount**, **5**.\n3. **Usage configuration**: **Usage count** (how many times it can be used). **Enable transfer** lets members give it to someone else.\n4. **Validity option**: how long the voucher stays valid.\n5. Click **Submit**.",
                      "images": [
                        "img/portal-ops/ly-rd-03-voucher.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Put the Gift in the Store for Points",
              "subtitle": "Connect → Store → Add bundle",
              "icon": "🛍️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add bundle",
                      "text": "Back on **Connect → Store**, click **Add bundle** in a category (e.g. *Voucher*). **Add category** (top right) makes a new one.",
                      "images": [
                        "img/portal-ops/ly-rd-04a-addbundle.webp"
                      ]
                    },
                    {
                      "title": "Name, price and points",
                      "text": "1. **Bundle name**, e.g. *Free Drink*, and **Store Category**.\n2. **Bundle image** (optional).\n3. **Bundle price**: the price in RM. **Bundle value** is an original price shown crossed out (leave 0 to hide it).\n4. **Point Needed**: the points a member uses for this bundle, e.g. **100**.",
                      "images": [
                        "img/portal-ops/ly-rd-04-bundle.webp"
                      ]
                    },
                    {
                      "title": "Pick the reward, then \"Add\"",
                      "text": "1. **Credit** (optional): credit the member also gets with this bundle.\n2. **Bundle reward**: tick the reward from Step 1.\n3. **Advanced Setting** (optional): **Internal bundle** hides it in the FeedMe member app, **Hide in POS** hides it in FeedMe POS, **Max purchase per user** and **Max bundle distribution** limit how many can be taken.\n4. Click **Add**.",
                      "images": [
                        "img/portal-ops/ly-rd-05-bundle-reward.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Things to Know",
              "subtitle": "Where members redeem",
              "icon": "💡",
              "tone": "green",
              "text": "- **Points for credit**, e.g. *100 points = RM50 credit*: in the bundle set **Point Needed** to **100** and **Credit** to **50**.\n- Members see the bundle in your store in the FeedMe member app (unless it is an **Internal bundle**).\n- Store sales and redemptions are in **View Store transactions** on the Store page. See also [Store: Sell Gift Cards and Credit Bundles](https://feedme-wiki.mipos.me/?article=connect-store)."
            }
          ]
        },
        {
          "id": "daily-checkin-program",
          "title": "Daily Check-in Program (Premium)",
          "description": "Members check in every day in the member app and get rewards after a number of check-ins: set the rules, milestone rewards, audience, dates and terms.",
          "tags": [
            "connect",
            "daily check-in",
            "check in",
            "stamp",
            "streak",
            "milestone reward",
            "premium",
            "program"
          ],
          "icon": "📆",
          "intro": "**What it is:** members check in once a day in the member app. After a set number of check-ins (a \"card\") they get the rewards you choose, e.g. an RM5 voucher at check-in 3 and a free drink at check-in 7. A business can have **one** daily check-in program. *Premium feature.*",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Daily Check-in",
              "subtitle": "Connect → Program → Daily check-in",
              "icon": "📆",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The program page",
                      "text": "In FeedMe Portal open **Connect → Program → Daily check-in**. You see the status, the **Rules** and the **Milestone rewards**.\n- **Edit** changes the program.\n- **View analytics** shows how many members checked in and the rewards given.\n- **End program** stops it.",
                      "images": [
                        "img/portal-ops/cn-dc-01-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Set the Rules",
              "subtitle": "Check-ins, streak and grace days",
              "icon": "📏",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Basics and rules",
                      "text": "1. **Name** and **Description**.\n2. **Check-ins required:** check-ins needed to complete one card (up to 40).\n3. **Require consecutive check-ins:** missing more days than the grace allows resets the progress to 0.\n4. **Grace days:** missed days a streak survives (0 = no grace).\n5. **Max per user:** leave empty for unlimited.",
                      "images": [
                        "img/portal-ops/cn-dc-02-edit.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Milestone Rewards",
              "subtitle": "What members get, and when",
              "icon": "🎁",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add the rewards",
                      "text": "Click **Add Reward**, choose the reward and the check-in it unlocks at, e.g. *RM5 Discount* at check-in 3 and *Drink Voucher* at check-in 7. Each reward is given once per card. The preview on the right shows what members see.",
                      "images": [
                        "img/portal-ops/cn-dc-03-rewards.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Audience, Dates and Terms",
              "subtitle": "Then Save",
              "icon": "👥",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Who and when",
                      "text": "1. **Start date** and **End date**.\n2. **Target audience:** **All customers**, or **Custom audience** with conditions, e.g. *Tier is Member Tier 1*.\n3. **Terms and conditions:** shown to members in the check-in details.\n4. Click **Save** (top right).",
                      "images": [
                        "img/portal-ops/cn-dc-04-audience.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "members-segments",
          "title": "Members & Segments",
          "description": "See every member with their tier, spend and visits, open a member to see their vouchers, credits and missions, and group members into segments.",
          "tags": [
            "connect",
            "member",
            "member list",
            "customer",
            "segment",
            "tier",
            "export members",
            "premium",
            "loyalty"
          ],
          "icon": "👥",
          "intro": "The **Member** list shows everyone who joined your membership. **Segments** (Premium) group members by rules, e.g. *Birthday this month* or *Tier 1 customers*.",
          "sections": [
            {
              "style": "accordion",
              "title": "Member List",
              "subtitle": "Connect → Loyalty → Member",
              "icon": "📋",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Find a member",
                      "text": "Open **Connect → Loyalty → Member**. Each row shows the member's name, phone number, join date, tier, spend and last visit. **Export** downloads the list. Click a member to see the details.",
                      "images": [
                        "img/portal-ops/cn-mb-01-list.webp"
                      ]
                    },
                    {
                      "title": "Member details",
                      "text": "The details show the profile (phone, tier, email, birthday) and **Activities**: customer since, outlet joined, visits, last visit and average spend. The tabs show the member's **Loyalty** (experience and credits), **Voucher**, **Mission** and **Game**, plus store bundles, segments and titles.",
                      "images": [
                        "img/portal-ops/cn-mb-02-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Segments (Premium)",
              "subtitle": "Connect → Loyalty → Segments",
              "icon": "🧩",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Your segments",
                      "text": "Open **Connect → Loyalty → Segments**. Each segment shows how many members it has and the % of all members. **Refresh segments** recalculates them. Click **Add segment**.",
                      "images": [
                        "img/portal-ops/cn-sg-01-list.webp"
                      ]
                    },
                    {
                      "title": "Add a segment",
                      "text": "1. **Segment title**.\n2. **Segment Type:** **Dynamic** (based on rules, recalculated automatically) or **Static** (based on imported data, not recalculated).\n3. **Segment Filter:** click **Add condition** to set the rules.\n4. **Segment Status: Active** recalculates the segment daily.\n5. Click **Review Segment**, then save.",
                      "images": [
                        "img/portal-ops/cn-sg-02-add.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "reward-cards",
          "title": "Reward Cards (Premium): Membership Cards with Card Numbers",
          "description": "Create membership cards with their own card numbers. Customers claim a card to unlock a bundle you choose. Create cards in bulk or with your own numbers, and design how they look.",
          "tags": [
            "connect",
            "reward cards",
            "card",
            "membership card",
            "member card",
            "card number",
            "bind card",
            "claim card",
            "bundle",
            "premium"
          ],
          "icon": "💳",
          "intro": "**What it is:** cards with unique card numbers. A customer **claims** (binds) a card to unlock a **bundle** you choose, e.g. credit or vouchers. Members give the card number to the cashier to use their member benefits. *Premium feature.*\n\n> Want customers to **buy** a value card and give it as a gift? Use a **Gift Card** in the Store instead: [Store: Sell Gift Cards and Credit Bundles](https://feedme-wiki.mipos.me/?article=connect-store).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Reward Cards",
              "subtitle": "Connect → Loyalty → Reward Cards",
              "icon": "💳",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Connect → Loyalty → Reward Cards",
                      "text": "The top shows how many cards are **issued**, **claimed** and **unclaimed**. The list shows every card with its number, bundle, status and dates. Use the **Claimed** and **Unclaimed** tabs, or search for a card number.",
                      "images": [
                        "img/connect-cards/rc-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Design the Card (Optional)",
              "subtitle": "Card design",
              "icon": "🎨",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Card design\"",
                      "text": "Your card designs are listed. Click **Add design** to add another.",
                      "images": [
                        "img/connect-cards/rc-03-design.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Create Cards",
              "subtitle": "Create cards",
              "icon": "➕",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Create cards\", fill it in, then click \"Save\"",
                      "text": "1. **Number type**: **Bulk number** (FeedMe makes unique numbers) or **Custom number** (enter your own).\n2. **Number of code**: how many cards, e.g. **50** → *50 cards will be created*. **Advance number setting** gives more control over the numbers.\n3. **Set card number on bind**: turn on to set the card number automatically when a member binds the card.\n4. **Activate bundle on bind**: choose the **bundle** the member gets when they claim the card. Make the bundle in the **Store** first.\n5. Check the **Design preview**, then click **Save**.",
                      "images": [
                        "img/connect-cards/rc-02-create.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Good to Know",
              "text": "- Card numbers look like *7893-2276-0493-2779*.\n- **Claimed & active** shows how many cards members have claimed, with the claim rate.\n- To delete an unclaimed card, click its 🗑 button."
            }
          ]
        },
        {
          "id": "connect-analytics-goals",
          "title": "Connect Analytics & Goals",
          "description": "Follow the setup steps for the goals you picked (Goals), and see member numbers: total and active members, member sales, repeat rate and voucher redemption (Analytic).",
          "tags": [
            "connect",
            "analytic",
            "analytics",
            "goals",
            "member sales",
            "repeat rate",
            "active members",
            "funnel",
            "dashboard"
          ],
          "icon": "📈",
          "intro": "**Goals** turns what you want (e.g. *reward my regular customers*, *win back quiet customers*) into a setup checklist. **Analytic** shows the same checklist plus your member numbers.",
          "sections": [
            {
              "style": "accordion",
              "title": "Your Goals Checklist",
              "subtitle": "Connect → Analytic / Goals",
              "icon": "✅",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Follow the steps",
                      "text": "Open **Connect → Analytic**. **Your goals** shows how many steps are done. Each step says which Connect section it uses (e.g. *Voucher*, *Review*). Click **Set up** to do the step, or **Mark as done**. **Customise** changes the list.",
                      "images": [
                        "img/portal-ops/cn-an-01-goals.webp"
                      ]
                    },
                    {
                      "title": "Change your goals",
                      "text": "**Connect → Goals** shows the goals you picked at the top. Click **Change goals** to pick different ones; the setup list follows.",
                      "images": [
                        "img/portal-ops/cn-gl-01-goals.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Member Numbers",
              "subtitle": "Further down Connect → Analytic",
              "icon": "📊",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Read the dashboard",
                      "text": "Choose the **outlet** and **dates** (and a period to compare with). The cards show **Total members**, **Active members**, **Member sales**, **Repeat rate**, **Voucher redemption rate** and members **flagged for review**. Below, the **Member funnel** shows how many members buy and come back.",
                      "images": [
                        "img/portal-ops/cn-an-02-metrics.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "whatsapp-bot",
          "title": "WhatsApp Bot (Beta)",
          "description": "Connect your WhatsApp Business number to see your WhatsApp audience, invite members to message you, broadcast deals and auto-reply.",
          "tags": [
            "connect",
            "whatsapp",
            "whatsapp bot",
            "auto reply",
            "broadcast",
            "beta",
            "chat"
          ],
          "icon": "💬",
          "intro": "**What it is:** the WhatsApp Bot replies to customers automatically and grows who you can reach on WhatsApp. *Beta feature.*",
          "sections": [
            {
              "style": "accordion",
              "title": "Connect Your WhatsApp Number",
              "subtitle": "Connect → WhatsApp Bot",
              "icon": "💬",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Connect and use it",
                      "text": "Open **Connect → WhatsApp Bot** and click **Connect WhatsApp** to connect the WhatsApp Business number your customers already message. After you connect:\n1. **See your audience:** customers who already messaged this number show up automatically.\n2. **Grow it with an audience invite:** FeedMe invites members to message you, with or without a reward.\n3. **Broadcast and auto-reply:** send deals from your own number. Teaching the bot is optional.",
                      "images": [
                        "img/portal-ops/cn-wa-01.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "referral-program",
          "title": "Referral Program (Premium): Members Invite Friends",
          "description": "Let members invite friends with their own referral link. Create the rewards, set the member's reward (with bigger rewards for more friends), the friend's reward, what the friend must do, and your terms.",
          "tags": [
            "connect",
            "referral",
            "refer a friend",
            "invite",
            "referral link",
            "referral reward",
            "referee",
            "referrer",
            "progressive reward",
            "premium"
          ],
          "icon": "🤝",
          "intro": "**What it is:** members share their own referral link. When a friend joins and does what you ask (e.g. pays a first bill), the friend and the member who shared can both get a reward. *Premium feature.*\n\n**Set it up in this order:** create the rewards → the member's reward → the friend's reward → what the friend must do → your terms.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Referral",
              "subtitle": "Connect → Referral, and how it works",
              "icon": "🤝",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Connect → Referral",
                      "text": "The **How it works** row shows the parts of the program:\n1. **Generate link**: a member's own referral link to share.\n2. **Referee join reward** (**Manage reward**): what the **friend** gets.\n3. **Referee meet criteria** (**Manage criteria**): what the friend must do.\n4. **Referer get reward**: what the **member who shared** gets. Set it in the **Referral** box below with **Add count**.",
                      "images": [
                        "img/portal-ops/cn-rf-01.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Create the Rewards",
              "subtitle": "Manage reward → Create reward",
              "icon": "🎁",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Manage reward\", then \"Create reward\"",
                      "text": "At the top right of the Referral page, click **Manage reward**. Then click **Create reward**.",
                      "images": [
                        "img/connect-referral/rf-02-reward-list.webp"
                      ]
                    },
                    {
                      "title": "Set up the reward, then click \"Confirm\"",
                      "text": "1. **Reward Name**, e.g. *Referral RM5 Credit*.\n2. **Reward Type**: **Loyalty** (credit, experience, points or a title) or **Voucher** (a discount).\n3. **Loyalty type**: e.g. **Credit**. Your titles show as **[Title] …**, e.g. *[Title] VIP*.\n4. **Receive reward(s)**: how much, e.g. **5**.\n5. **Expire After (days)**: e.g. **30**.\n6. Click **Confirm**.\n\nMake a reward for the member and one for the friend. They can be the same reward.",
                      "images": [
                        "img/connect-referral/rf-03-create-reward.webp",
                        "img/connect-referral/rf-03c-loyalty-types.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: The Member's Reward",
              "subtitle": "Referral box → Add count",
              "icon": "🏆",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Add count\" and set the range",
                      "text": "Go back to the Referral page. In the **Referral** box, click **Add count**:\n1. **Min referral count** and **Max referral count**: e.g. **1** to **5** = this reward is given for each of the member's 1st to 5th friends. Leave **Max** empty for no limit.\n2. **Referrer reward**: tick the member's reward from Step 2.\n3. Click **Submit**.",
                      "images": [
                        "img/connect-referral/rf-04-add-count.webp"
                      ]
                    },
                    {
                      "title": "Bigger rewards for more friends (optional)",
                      "text": "Click **Add count** again for the next range, e.g. **6** to **10** → a bigger reward.\n\nWant different rewards for different members (e.g. Gold members)? Click **Add referral tier** at the top right and choose who it is for."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: The Friend's Reward",
              "subtitle": "How it works → Referee join reward",
              "icon": "🎉",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the friend's reward, then click \"Save\"",
                      "text": "In **How it works**, under **Referee join reward**, click **Manage reward**. Tick the friend's reward from Step 2 and click **Save**.",
                      "images": [
                        "img/connect-referral/rf-05-referee-reward.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 5: What the Friend Must Do",
              "subtitle": "Manage criteria → Add Criteria",
              "icon": "✅",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Manage criteria\", then \"Add Criteria\"",
                      "text": "In **How it works**, under **Referee meet criteria**, click **Manage criteria**. Then click **Add Criteria**.",
                      "images": [
                        "img/connect-referral/rf-06a-criteria-list.webp"
                      ]
                    },
                    {
                      "title": "Set the rule, then click \"Submit\"",
                      "text": "1. **Name**, e.g. *First bill*.\n2. **Verify status**: **Auto** = checked by the rules here. **Manual** = you approve each referral yourself in the **Record** tab.\n3. **Trigger**: **Bill complete** (the friend pays a bill) or **Feedback** (the friend gives feedback).\n4. **Spending Criteria** (optional): click **Add condition** for rules, e.g. a minimum bill amount.\n5. Click **Submit**.\n\nNo criteria? The rewards are given as soon as the friend joins.",
                      "images": [
                        "img/connect-referral/rf-06b-add-criteria.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 6: Terms and Conditions",
              "subtitle": "A PDF for your members",
              "icon": "📄",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Upload your terms, then click \"Save\"",
                      "text": "Click **Terms and conditions** at the top right. Upload a **PDF** (max **8 MB**) and click **Save**.",
                      "images": [
                        "img/connect-referral/rf-07-terms.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check Your Referrals",
              "subtitle": "The Record tab",
              "icon": "📋",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "See every referral in \"Record\"",
                      "text": "Open the **Record** tab: who invited whom, the criteria and the **Status** of each referral. With **Manual** criteria, approve the referrals here.",
                      "images": [
                        "img/connect-referral/rf-08-record.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Good to Know",
              "text": "- Each friend can join only once, through one member's link.\n- One receipt counts for one member: attach the member to the bill **before** checkout.\n- A refund does not take back a referral reward.\n- Keep the rules simple. Ask MIPOS to have FeedMe check your settings before you start (1–3 working days)."
            }
          ]
        },
        {
          "id": "connect-store",
          "title": "Store: Sell Gift Cards and Credit Bundles",
          "description": "Set up the Connect store, then sell gift cards and reward bundles such as credit top-ups (e.g. pay RM20, get 20 credits) and voucher bundles.",
          "tags": [
            "connect",
            "store",
            "gift card",
            "top up",
            "credit bundle",
            "voucher bundle",
            "sell credits",
            "prepaid"
          ],
          "icon": "🎁",
          "intro": "**What it is:** the store sells **gift cards** and **reward bundles** (e.g. credit top-ups and vouchers) to your customers.\n\n> Gift cards are a Premium feature and need a payout account: see [Payment Integration (Online): Payout Account](https://feedme-wiki.mipos.me/?article=payout-account).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Set Up the Store",
              "subtitle": "Connect → Store",
              "icon": "🏪",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Complete the setup",
                      "text": "Open **Connect → Store**.\n1. **Complete store settings:** add your business and store information (**Store setting**).\n2. **Set up payout accounts** (optional): not needed for bundles, but needed to receive payouts from your sales and to sell gift cards.\n\n**View Store transactions** shows what was sold.",
                      "images": [
                        "img/portal-ops/cn-st-01.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Add Bundles and Gift Cards",
              "subtitle": "Categories and bundles",
              "icon": "🛍️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Bundles",
                      "text": "Bundles are grouped in categories, e.g. **TopUp** (pay RM20, get 20 credits) and **Voucher**. Click **Add bundle** in a category, or **Add category** (top). **Create gift card** sells gift cards.",
                      "images": [
                        "img/portal-ops/cn-st-02-bundles.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "connect-transactions",
          "title": "Connect Transactions: Points, Credits & Store Sales",
          "description": "See every loyalty transaction (credits, experience and vouchers earned, spent or expired) and store sales, filtered by type, source and date.",
          "tags": [
            "connect",
            "transaction",
            "credit",
            "experience",
            "points",
            "loyalty transactions",
            "store sales",
            "expired"
          ],
          "icon": "🧾",
          "intro": "Every time a member earns, spends or loses credits, experience or vouchers, it is recorded here. Store sales are in their own tab.",
          "sections": [
            {
              "style": "accordion",
              "title": "See the Transactions",
              "subtitle": "Connect → Transaction",
              "icon": "🧾",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Filter the list",
                      "text": "Open **Connect → Transaction**.\n1. **Collection** shows credits, experience and vouchers; **Store** shows store sales.\n2. Filter by **Type**, **Source** and **dates**.\n\nEach row shows the date, amount, type (e.g. *Credit*, *Experience*), source (e.g. *Spending*, *Expired*), the member and the status. The icons at the top right search and export.",
                      "images": [
                        "img/portal-ops/cn-tx-01.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "marketing-materials",
          "title": "Marketing Materials (AI Images and Captions)",
          "description": "Use the AI tool in Connect to generate marketing images and captions for your social media and other platforms.",
          "tags": [
            "connect",
            "marketing material",
            "ai",
            "poster",
            "caption",
            "social media",
            "image"
          ],
          "icon": "🎨",
          "intro": "Connect's AI tool creates marketing **images** and **captions** for the platform you choose.",
          "sections": [
            {
              "style": "accordion",
              "title": "Generate Material",
              "subtitle": "Connect → Marketing Materials",
              "icon": "🎨",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Create a material",
                      "text": "Open **Connect → Marketing Materials** and click **Generate material**. Follow the steps to choose the platform and what to promote, then use the image and caption it creates.",
                      "images": [
                        "img/portal-ops/cn-mm-01.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "online-reviews",
          "title": "Online Reviews (Google & Facebook)",
          "description": "Connect Google and Facebook to bring your online reviews into FeedMe, then see the star summary and filter reviews by source, outlet and date.",
          "tags": [
            "connect",
            "review",
            "google review",
            "facebook review",
            "rating",
            "online review",
            "reputation"
          ],
          "icon": "⭐",
          "intro": "Bring your **Google** and **Facebook** reviews into one place.\n\n> Ratings that customers leave after ordering are in [Customer Feedback](https://feedme-wiki.mipos.me/?article=customer-feedback).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Connect Google and Facebook",
              "subtitle": "Connect → Review → Settings",
              "icon": "🔗",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Connect your accounts",
                      "text": "Open **Connect → Review**, tab **Settings**. Click **Connect** next to **Google** and **Facebook** and log in, to start importing reviews.",
                      "images": [
                        "img/portal-ops/cn-rv-02-settings.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Read the Reviews",
              "subtitle": "Connect → Review → Overview",
              "icon": "⭐",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Summary and filters",
                      "text": "The **Overview** tab shows the average rating and how many reviews got each star. Filter by **Source**, **Location**, **dates** and review type, and sort by newest or oldest.",
                      "images": [
                        "img/portal-ops/cn-rv-01.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "connect-settings-audit-bin",
          "title": "Connect Settings, Audit Logs & Bin",
          "description": "Membership name and join link, counter app devices, SMS / email / WhatsApp senders, loyalty options; who changed what (Audit Logs); and restoring deleted campaigns (Bin).",
          "tags": [
            "connect",
            "setting",
            "connect setting",
            "member app url",
            "join link",
            "counter app",
            "sms brand name",
            "free credit as discount",
            "auto revert reward",
            "audit log",
            "bin",
            "restore campaign"
          ],
          "icon": "⚙️",
          "intro": "Settings for your membership and loyalty, a log of changes, and a bin for deleted campaigns.",
          "sections": [
            {
              "style": "accordion",
              "title": "Connect Settings",
              "subtitle": "Connect → Setting",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Membership and devices",
                      "text": "Open **Connect → Setting**.\n1. **Membership title** and **Member app URL** (the link customers use to join; copy it).\n2. **Cover image** for the member app.\n3. **Counter App:** **Link Device** to link a counter app device to an outlet.\n4. **Advertisements** (Premium) and the **SMS** brand name for messages.",
                      "images": [
                        "img/portal-ops/cn-set-01.webp"
                      ]
                    },
                    {
                      "title": "Senders and loyalty options",
                      "text": "1. **Email** and **WhatsApp Channel** used to send broadcasts.\n2. **Free Credit as Discount:** free credit can be used as a discount on the bill (POS v6.56 or later).\n3. **Member Card** (Premium): members can bind a card in the member app.\n4. **Auto Revert Reward:** rewards are taken back automatically when a refund is done on the POS.\n5. **Activation Location** and **Allowed Phone Countries**.\n6. Click **Update**.",
                      "images": [
                        "img/portal-ops/cn-set-02.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Audit Logs",
              "subtitle": "Connect → Audit Logs",
              "icon": "🕵️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Who changed what",
                      "text": "Open **Connect → Audit Logs**. Filter by **module**, **request method** and **dates**. Each row shows what was changed, by which user and when.",
                      "images": [
                        "img/portal-ops/cn-au-01.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Bin: Restore a Deleted Campaign",
              "subtitle": "Connect → Bin",
              "icon": "🗑️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Restore",
                      "text": "Open **Connect → Bin**. It lists deleted promotions, vouchers and programs with the date they were deleted. Click **⋮ → Restore** on a row to bring it back.",
                      "images": [
                        "img/portal-ops/cn-bin-01.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "restaurant-operation",
      "section": "portal",
      "name": "Restaurant Operation",
      "icon": "🏪",
      "color": "#22C55E",
      "bgColor": "#EBFFF4",
      "description": "Day-to-day restaurant operations, order management, and workflow guides.",
      "articles": [
        {
          "id": "service-charge-setup",
          "title": "Service Charge Setup",
          "description": "Turn on service charge for an outlet in the FeedMe Portal: set the rate, choose exclusive or inclusive, and add custom rules for some items, tables or order types (e.g. Dine In only).",
          "tags": [
            "service charge",
            "service-charge",
            "charge",
            "dine in",
            "operation",
            "setup"
          ],
          "icon": "🧾",
          "intro": "**Example used in this guide:** a **10% service charge** for the outlet **MIPOS Cafe**.\n\nService charge is set **for each outlet** in **FeedMe Portal → Restaurant Operation → Operation Settings → Service Charge**. Nothing changes until you click **Save Setting**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Service Charge Page",
              "subtitle": "Restaurant Operation → Operation Settings → Service Charge",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the apps menu and choose \"Restaurant Operation\"",
                      "text": "Click the apps menu at the top left. It shows the name of the app you are in, e.g. *Menu* or *Report*. Then click **Restaurant Operation**.",
                      "images": [
                        "img/service-charge/sc-01-apps.webp"
                      ]
                    },
                    {
                      "title": "Go to Service Charge, choose the outlet and turn it on",
                      "text": "1. In the left menu, click **Operation Settings** to open it, then click **Service Charge**.\n2. **Choose the outlet** at the top. Each outlet has its own service charge.\n3. **Turn on** the **Service Charge** switch. The settings appear below it.",
                      "images": [
                        "img/service-charge/sc-02-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Set the Service Charge",
              "subtitle": "When to charge, the rate and the type",
              "icon": "💯",
              "tone": "red",
              "text": "How the options change the bill (10% service charge, RM100.00 bill):\n\n| Setting | Result |\n|---|---|\n| **Exclusive** | RM100.00 + RM10.00 service charge = **RM110.00** |\n| **Inclusive** | The customer pays **RM100.00**. The service charge is already inside the price. |\n| **Before bill discount** (RM20.00 bill discount) | Service charge is 10% of RM100.00 = **RM10.00** |\n| **After bill discount** (RM20.00 bill discount) | Service charge is 10% of RM80.00 = **RM8.00** |",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Fill in the settings, then click \"Save Setting\"",
                      "text": "1. **Charge When**: work out the service charge **Before bill discount** or **After bill discount**.\n2. **Rate**: the service charge in percent, e.g. **10**.\n3. **Service charge type**: **Exclusive** adds the service charge on top of the bill. **Inclusive** means your prices already include it.\n4. Click **Save Setting**.",
                      "images": [
                        "img/service-charge/sc-03-settings.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Custom Service Charge (Only Some Orders)",
              "subtitle": "Different rules for some items, tables or order types",
              "icon": "🎯",
              "tone": "purple",
              "text": "Use a custom service charge when the charge should **not** apply to every order, e.g. **10% for Dine In only**, or a different rate for some items or tables.",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add a custom service charge and set its rules",
                      "text": "Under **Custom Service Charge**, use an existing card or click **+ Add service charge** for a new one.\n\n1. **Rate**: e.g. **10**.\n2. **Select item**: click **All** to choose which items get this service charge.\n3. **Select table**: click **All** to choose the tables.\n4. **Apply for**: tick the order types, e.g. only **Dine In**.\n5. **+ Add service charge**: add another card for a different rate or rule.\n6. Click **Save Setting**.",
                      "note": "Example: to charge **10% for Dine In only**, keep the main **Rate** at **0** and add a custom service charge of **10** with only **Dine In** ticked. Click the bin icon on a card to remove it.",
                      "images": [
                        "img/service-charge/sc-04-custom.webp"
                      ]
                    },
                    {
                      "title": "Choose the items, then click \"Confirm\"",
                      "text": "Tick the items that get this service charge and untick the rest. Tick a category name to select all its items. Use **Search** to find an item quickly.\n\n**All (Including custom item)** also covers custom items.",
                      "images": [
                        "img/service-charge/sc-05-items.webp"
                      ]
                    },
                    {
                      "title": "Choose the tables, then click \"Confirm\"",
                      "text": "Tick the tables that get this service charge and untick the rest.",
                      "images": [
                        "img/service-charge/sc-06-tables.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check It on the POS",
              "subtitle": "Make a test order",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Make a test order and check the bill",
                      "text": "At the POS of that outlet, make a test order and check that the bill shows the **service charge**. For a Dine In only rule, also check that a Takeaway order has no service charge.\n\nIf it does not show yet, close and reopen the FeedMe POS app, then try again.",
                      "note": "To stop charging service charge, turn off the **Service Charge** switch and click **Save Setting**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "table-setup",
          "title": "Table Setup",
          "description": "Add tables one by one or in a batch, group them into layouts such as Indoor / Outdoor, place them on a floor plan, and download QR codes for ordering at the table.",
          "tags": [
            "table",
            "qr",
            "layout",
            "floor plan",
            "nfc",
            "operation",
            "setup"
          ],
          "icon": "🪑",
          "intro": "**Example used in this guide:** the outlet **MIPOS Cafe** with tables **1–20**, plus new tables **A1–A10** for a patio.\n\nTables are set up **for each outlet** in **FeedMe Portal → Restaurant Operation → Table**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Table Page",
              "subtitle": "Restaurant Operation → Table",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Table\" and choose the outlet",
                      "text": "Open the apps menu at the top left and choose **Restaurant Operation** (see the **Service Charge Setup** page for a picture of this menu).\n\n1. Click **Table** in the left menu.\n2. **Choose the outlet** at the top. Each outlet has its own tables.\n3. Click **+ Add table** to add tables.",
                      "note": "The list shows each table, its **Layout** (area) and **NFC tag**. Click the tabs (**All tables**, **Outdoor**, **Indoor**) to see one layout at a time.",
                      "images": [
                        "img/table-setup/ts-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Add Tables",
              "subtitle": "One table, or many at once",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add one table",
                      "text": "Click **+ Add table**, keep **Single**, type the **Table name** (e.g. *21*) and click **Add**.",
                      "images": [
                        "img/table-setup/ts-02-add-single.webp"
                      ]
                    },
                    {
                      "title": "Add many tables at once (Batch create)",
                      "text": "1. Click **Batch create**.\n2. **Prefix / Suffix** (optional): text before or after the number. Prefix *A* gives *A1, A2, A3…*\n3. **Start** and **End**: the first and last number, e.g. *1* and *10*.\n4. **Preview** shows the tables that will be made, e.g. *A1 … A10 (10 tables)*.\n5. Click **Add**.",
                      "note": "Turn on **Pad with leading zeros** to get *A01, A02…* instead of *A1, A2…*",
                      "images": [
                        "img/table-setup/ts-03-add-batch.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Group Tables into Layouts (Areas)",
              "subtitle": "e.g. Indoor, Outdoor, Patio",
              "icon": "🗺️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add, rename or reorder layouts",
                      "text": "Click **Edit layout**. In **Manage layouts**:\n\n1. Type a **new layout name**, e.g. *Patio*, and click **Add**.\n2. **Drag** the ☰ handle to change the order of the layout tabs.\n3. Click the pencil to **rename** a layout, or the bin to **delete** it.\n\nClose the panel with **✕** when you are done.",
                      "note": "Next, put tables into the layout with **⋮ → Move to** (see **Table Options** below).",
                      "images": [
                        "img/table-setup/ts-04-layouts.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Table Options (⋮ Menu)",
              "subtitle": "Rename, move, QR code, NFC tag or remove a table",
              "icon": "⚙️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click ⋮ on a table row",
                      "text": "1. **Edit**: rename the table.\n2. **Move to**: put the table in a layout.\n3. **View QR code**: show this table's QR code.\n4. **Bind NFC tag**: link an NFC tag to the table.\n5. **Remove**: delete the table.",
                      "images": [
                        "img/table-setup/ts-05-menu.webp"
                      ]
                    },
                    {
                      "title": "Move a table into a layout",
                      "text": "Choose **⋮ → Move to**, pick the layout (e.g. *Outdoor*) and click **Update**. The table now shows under that layout's tab.",
                      "images": [
                        "img/table-setup/ts-06-moveto.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Place Tables on the Floor Plan",
              "subtitle": "Arrange the tables like your real dining area",
              "icon": "📐",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Switch to the floor plan and place the tables",
                      "text": "1. Click the **floor plan** button (the grid icon next to the list icon).\n2. Choose the **layout** tab, e.g. *Outdoor*.\n3. Under **Unplaced tables**, click a table to place it on the plan.",
                      "images": [
                        "img/table-setup/ts-09-plan.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "QR Codes for Ordering at the Table",
              "subtitle": "Download, print and put one QR code on each table",
              "icon": "📱",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Download QR codes for many tables",
                      "text": "Click **Download QR Code** at the top of the Table page.\n\n1. **Choose a design**: **Plain**, **Logo**, an **A6** card or a **10×10cm** sticker.\n2. **Tick the tables**. Tick a group name (e.g. *Other*) to select all its tables.\n3. Click **Download**, then print the codes and put each one on its table.",
                      "images": [
                        "img/table-setup/ts-07-qr-download.webp"
                      ]
                    },
                    {
                      "title": "View or share one table's QR code",
                      "text": "Choose **⋮ → View QR code** on the table row.\n\n1. The **QR code** for that table.\n2. **Copy Link**: copy the table's ordering link.\n3. **Download**: save the QR code image.",
                      "note": "Each table has its own QR code. Make sure each printed code is on the right table, so orders go to that table.",
                      "images": [
                        "img/table-setup/ts-08-qr-view.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "payment-setup",
          "title": "Payment Setup",
          "description": "Add and manage the payment methods your POS accepts: built-in types such as DuitNow or Touch 'n Go, your own custom ones such as Bank Transfer, opening the cash drawer, and card or wallet reconcile.",
          "tags": [
            "payment",
            "payment type",
            "cash drawer",
            "reconcile",
            "card",
            "e-wallet",
            "operation",
            "setup"
          ],
          "icon": "💳",
          "intro": "**Example used in this guide:** the outlet **MIPOS Cafe**, adding a custom **Bank Transfer** payment and a **Card Terminal** payment that asks for the card type.\n\nPayment types are set **for each outlet** in **FeedMe Portal → Restaurant Operation → Payment**. They are the payment methods staff choose at checkout on the POS.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Payment Page",
              "subtitle": "Restaurant Operation → Payment",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Payment\" and choose the outlet",
                      "text": "Open the apps menu at the top left and choose **Restaurant Operation**.\n\n1. Click **Payment** in the left menu.\n2. **Choose the outlet** at the top.\n3. Click **+ Add Payment Type** to add a payment.\n4. The list shows if each payment opens the cash drawer (**Pulse Drawer**) and its **Type**: **Default** (built-in) or **Custom** (made by you).\n5. Click the pencil to **edit** a payment, or the bin to **delete** it.",
                      "note": "Use **Search payment type** at the top right to find a payment quickly.",
                      "images": [
                        "img/payment-setup/pay-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Add a Payment Type",
              "subtitle": "A built-in type, or your own custom one",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose a built-in payment type, or \"Custom\"",
                      "text": "Click **+ Add Payment Type** and open **Select Payment Type**.\n\n- Choose a **built-in** type from the list, e.g. **ALI PAY**, **BOOST**, **GRAB PAY** or **DEBIT CARD**.\n- Choose **Custom** to make your own, e.g. *Bank Transfer* or *Shopee Food*.",
                      "images": [
                        "img/payment-setup/pay-02-types.webp"
                      ]
                    },
                    {
                      "title": "Fill in the details, then click \"Save\"",
                      "text": "1. **Select Payment Type**: e.g. **Custom**.\n2. **Payment Name**: the name staff see on the POS, e.g. *Bank Transfer*.\n3. **Pulse Drawer**: turn on to **open the cash drawer** after checkout with this payment. Usually only for cash.\n4. **Reconcile**: choose **No reconcile** unless you need it (see the next section).\n5. Click **Save**.",
                      "images": [
                        "img/payment-setup/pay-03-custom.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Reconcile: Ask for the Card or Wallet Type",
              "subtitle": "e.g. Visa / Mastercard, or Touch 'n Go / Boost",
              "icon": "🧾",
              "tone": "purple",
              "text": "With reconcile on, the POS **asks staff to pick the card or wallet type after checkout** with this payment. This helps you match your sales with the card terminal or e-wallet reports.",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose card or wallet type and list the types",
                      "text": "1. Choose **Reconcile with card type** or **Reconcile with wallet type**.\n2. Type each type under **Supported Card Types** (or **Supported Wallet Types**), e.g. *Visa* and *Mastercard*.\n3. Click **Add Card Type** (or **Add Wallet Type**) to add another. Drag ☰ to change the order.\n4. Click **Save**.",
                      "note": "**Do not press Enter** after typing in these boxes, as it can save the form early. Click the next box instead.",
                      "images": [
                        "img/payment-setup/pay-04-reconcile.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Edit or Delete a Payment Type",
              "subtitle": "Change the cash drawer or reconcile settings",
              "icon": "✏️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click the pencil, make your changes, then click \"Save\"",
                      "text": "- **Default** payments (e.g. *CASH*, *TOUCH N GO*): the name cannot be changed. You can only turn **Pulse Drawer** on or off.\n- **Custom** payments (e.g. *GrabFood*): you can change the name, **Pulse Drawer** and **Reconcile**.\n\nTo remove a payment you no longer use, click the bin on its row.",
                      "note": "Check that a payment is no longer used at the outlet before you delete it.",
                      "images": [
                        "img/payment-setup/pay-05-edit-default.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check It on the POS",
              "subtitle": "Make a test checkout",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Make a test checkout",
                      "text": "On the POS of that outlet, start a test checkout. The new payment should appear in the payment list.\n\n- With **Pulse Drawer** on, the cash drawer opens after payment.\n- With **Reconcile** on, the POS asks for the card or wallet type.\n\nIf the new payment does not show yet, close and reopen the FeedMe POS app, then try again."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "reason-template-setup",
          "title": "Reason Template Setup",
          "description": "Set the list of reasons staff choose from when they void, refund, reject an order, give a discount or change menu availability.",
          "tags": [
            "reason",
            "template",
            "void",
            "refund",
            "discount",
            "operation",
            "setup"
          ],
          "icon": "📝",
          "intro": "**Example used in this guide:** void reasons *Customer changed mind*, *Wrong order* and *Item finished*.\n\nReason templates are set **for each outlet** in **FeedMe Portal → Restaurant Operation → Reason template**. When staff do one of these actions, they pick a reason from your list.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Reason Template Page",
              "subtitle": "Restaurant Operation → Reason template",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Reason template\" and choose the outlet",
                      "text": "Open the apps menu at the top left and choose **Restaurant Operation**.\n\n1. Click **Reason template** in the left menu.\n2. **Choose the outlet** at the top.\n3. Click **+ Add reason template** for a new one.\n4. Click the pencil to **edit** a template, or the bin to **delete** it.",
                      "note": "The list shows each template's **Action**, its **Reasons**, and whether it is **Compulsory** and **Allows Other**.",
                      "images": [
                        "img/reason-template/rt-01-page.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Add a Reason Template",
              "subtitle": "Choose the action, type the reasons, set the options",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose the action",
                      "text": "Click **+ Add reason template**, then open **Action** and choose what the reasons are for:\n\n| Action | Staff choose a reason when they… |\n|---|---|\n| **Void** | void an item or an order |\n| **Refund** | refund a bill |\n| **Reject Order** | reject an order |\n| **Discount** | give a discount |\n| **Amend menu availability** | change an item's availability (e.g. mark it sold out) |",
                      "images": [
                        "img/reason-template/rt-02-actions.webp"
                      ]
                    },
                    {
                      "title": "Enter the reasons and options, then click \"Save\"",
                      "text": "1. **Action**: e.g. **Void**.\n2. **Reasons**: type each reason in its own box, e.g. *Customer changed mind*, *Wrong order*, *Item finished*. A new empty box appears after each one. Drag ☰ to change the order, and click ✕ to remove a reason.\n3. **Compulsory**: staff **must** choose a reason before they can finish this action.\n4. **Allow Other**: staff can type their own reason if it is not in the list.\n5. Click **Save**.",
                      "note": "**Do not press Enter** after typing a reason: Enter saves the template straight away. Click the next empty box instead. Keep all the reasons for one action in one template.",
                      "images": [
                        "img/reason-template/rt-03-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check It on the POS",
              "subtitle": "Try the action on a test order",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Try the action and check the reason list",
                      "text": "On the POS of that outlet, try the action on a test order, e.g. void an item. The reason list should appear. With **Compulsory** on, staff cannot finish without choosing a reason.\n\nIf the list does not show yet, close and reopen the FeedMe POS app, then try again.",
                      "note": "To change the reasons later, click the pencil on the template's row, edit, and click **Save**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "receipt-check",
          "title": "Check a Receipt (Bill) in FeedMe Portal",
          "description": "Find any past receipt by outlet, date or bill number in Restaurant Operation → Receipt, and see its items, tax, total and payment.",
          "tags": [
            "receipt",
            "bill",
            "check receipt",
            "find bill",
            "invoice no",
            "bill id",
            "transaction",
            "export receipts",
            "resit"
          ],
          "icon": "🧾",
          "intro": "Use this to look up a past bill, e.g. when a customer asks about a receipt or you check a refund or void.\n\n> To print a receipt again, use the POS: [POS V7: Transaction (Refund, Reprint, Payment Method, Resend)](https://feedme-wiki.mipos.me/?article=pos-v7-transaction).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Find the Receipt",
              "subtitle": "Apps menu → Restaurant Operation → Receipt",
              "icon": "🔎",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Receipt",
                      "text": "In FeedMe Portal click the **apps menu** (top left), choose **Restaurant Operation**, then **Receipt** on the left.\n1. **Outlet:** choose the outlet.\n2. **Date range:** pick a preset (e.g. *Yesterday*, *Last 7 days*) or dates, then click **Apply**.\n3. **Search** by receipt number or bill ID.\n\nEach row shows the receipt number, table, time, status, total and payment type. **Export** downloads the list.",
                      "images": [
                        "img/portal-ops/rc-01-receipt-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Open the Receipt",
              "subtitle": "Items, tax, total and payment",
              "icon": "📄",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "See the details",
                      "text": "Click a row. The **Receipt** tab shows the bill: invoice number, date, cashier, table and pax, the items, SST, rounding, total and payment.\n\nThe **Activity**, **Order records** and **Transactions** tabs show the bill's history and payments.",
                      "images": [
                        "img/portal-ops/rc-02-receipt-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "delivery-manual-order",
          "title": "Manual Delivery Orders at the POS (GrabFood, foodpanda, ShopeeFood)",
          "description": "Without the delivery integration, turn on a local delivery company (e.g. Grab Food) so cashiers can key in delivery orders at the POS with its own menu prices and payment type.",
          "tags": [
            "delivery",
            "manual delivery",
            "grabfood",
            "grab food",
            "foodpanda",
            "shopeefood",
            "local delivery company",
            "delivery order",
            "order setting",
            "activate manual integration",
            "pos v7"
          ],
          "icon": "🛵",
          "intro": "**What it is:** if your shop is **not integrated** with GrabFood, foodpanda or ShopeeFood, cashiers can still key in those orders at the POS under **Delivery**. Turn each company on once in FeedMe Portal.\n\n> For orders that come into the POS automatically from the delivery apps, see [Delivery Integration](https://feedme-wiki.mipos.me/?article=delivery-integration).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Order Setting → Delivery",
              "subtitle": "Restaurant Operation → Operation Settings",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Find the delivery company",
                      "text": "In FeedMe Portal click the **apps menu** (top left) and choose **Restaurant Operation**.\n1. Open **Operation Settings → Order Setting**.\n2. Open the **Delivery** tab and choose your outlet.\n3. Under **Local delivery company**, find the company (use **Search**, e.g. *grab*) and click it.\n\n> **Integrated delivery company** (above it) is for the automatic integration. Leave it as it is.",
                      "images": [
                        "img/portal-ops/dm-01-order-setting.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Turn On the Company",
              "subtitle": "Activate Manual Integration",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set it up and Save",
                      "text": "1. Turn on **Activate Manual Integration** (\"POS system can add delivery order with this company\").\n2. **Catalog:** the menu and prices for this company, e.g. your delivery catalog with delivery prices (see [Catalog](https://feedme-wiki.mipos.me/?article=catalog-guide)).\n3. **Payment Type:** **Default** records the bill as paid by the company (e.g. *GRAB FOOD*), or choose **Cash**.\n4. **Order Setting:** **Bill Rounding**, **Custom order number** (the cashier types the order number) and **Required remark** (the cashier must type a remark).\n5. Click **Save**.\n\nDo the same for each company you use: Grab Food, foodpanda, ShopeeFood.",
                      "images": [
                        "img/portal-ops/dm-02-company.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Take the Order at the POS",
              "subtitle": "Delivery + → choose the company",
              "icon": "🛵",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Key in the order",
                      "text": "On the POS table screen, tap **Delivery +** under *Other bills* and choose the company. Add the dishes, **Send** and take payment the same way as a takeaway order (see [POS V7: Take an Order & Payment](https://feedme-wiki.mipos.me/?article=pos-v7-order-payment)).\n\n> The picture is from FeedMe's demo shop, which only lists *In House*. Your shop lists the companies you turned on in Step 2.",
                      "images": [
                        "img/portal-ops/dm-03-pos-select.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "upselling-settings",
          "title": "Upselling: Choose Which Items Customers Are Suggested",
          "description": "Set which products the ordering app recommends to customers: switch a product on and give it a weight (0% excludes it, 100% is the strongest preference), check the customer preview, then Apply.",
          "tags": [
            "upselling",
            "upsell",
            "recommendation",
            "suggested items",
            "cart recommendations",
            "ai ranking",
            "weight",
            "connect upselling"
          ],
          "icon": "⭐",
          "intro": "**What it is:** when customers order by themselves, FeedMe suggests extra items (**Restaurant recommendations** and **Cart recommendations**). By default the suggestions use **AI ranking**. Upselling settings let you push or hide products.\n\n> The same page is also in **Connect → Upselling**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Upselling Settings",
              "subtitle": "Restaurant Operation → Operation Settings",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set the products",
                      "text": "In FeedMe Portal open **Restaurant Operation → Operation Settings → Upselling Settings**.\n1. **Editing scope:** **Business defaults** for all outlets, or choose one outlet. Outlet settings override the defaults.\n2. **Search** for a product.\n3. Turn its **switch** on, then drag the weight: **0%** excludes it, **100%** gives it the strongest preference (not a guaranteed place). Products that stay off use **AI ranking**.\n4. **Customer preview** (right) shows the suggestions **Before** and **After** your change, for *Restaurant recommendations* and *Cart recommendations*.\n5. Click **Apply** to save, or **Discard**.",
                      "images": [
                        "img/portal-ops/up-01-upselling.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "deposit-setup",
          "title": "Deposit: Booking Deposits, Forfeit and Refund Rules",
          "description": "Turn on deposits and set whether they can be used at other outlets, returned, forfeited after the booking date or refunded; see every deposit in Restaurant Operation → Deposit.",
          "tags": [
            "deposit",
            "booking deposit",
            "reservation deposit",
            "forfeit",
            "refund deposit",
            "deposit settings",
            "cross outlet"
          ],
          "icon": "💰",
          "intro": "**What it is:** a deposit is money a customer pays in advance for a booking. Turn deposits on and set the rules once; the list shows every deposit.\n\n> On the POS, deposits also appear under **Schedule** (the clock icon at the bottom) → **Deposits**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: See the Deposits",
              "subtitle": "Restaurant Operation → Deposit",
              "icon": "📋",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The deposit list",
                      "text": "In FeedMe Portal open **Restaurant Operation → Deposit**. Choose the **outlet** and **dates**. Each deposit shows its reference number, phone number, who created it, the **booking date**, the outlets it can be used at, status and amount. Click **Deposit settings** (top right) to set the rules.",
                      "images": [
                        "img/portal-ops/dp-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Deposit Settings",
              "subtitle": "Turn on and set the rules",
              "icon": "⚙️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set the rules",
                      "text": "1. **Activate deposit:** turn deposits on.\n2. **Allow cross outlets:** the deposit can be used at the outlets you choose, e.g. *All outlets*.\n3. **Return excess deposit amount:** give back the part of the deposit that is not used.\n4. **Allow forfeit deposit after booking date:** keep the deposit if it is not used within this many **days** after the booking date.\n5. **Allow refund deposit:** add refund rules, e.g. cancel **1 day** before → refund **100%**. **Add refund rule** adds more.\n6. Click **Save settings**.",
                      "images": [
                        "img/portal-ops/dp-02-settings.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "customer-feedback",
          "title": "Customer Feedback: See Ratings and Call Customers",
          "description": "See the star ratings and comments customers leave, filter by outlet, stars and date, and call a customer back.",
          "tags": [
            "feedback",
            "rating",
            "review",
            "stars",
            "customer feedback",
            "complaint",
            "call customer"
          ],
          "icon": "💬",
          "intro": "See the ratings and comments customers leave for your outlets, and call a customer back.\n\n> Online reviews are in **Connect → Review**.",
          "sections": [
            {
              "style": "accordion",
              "title": "See the Feedback",
              "subtitle": "Restaurant Operation → Feedback",
              "icon": "⭐",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Read and follow up",
                      "text": "In FeedMe Portal open **Restaurant Operation → Feedback**.\n1. Filter by **outlet**, **star rating** and **date**, or search.\n2. Each review shows the stars, date, outlet and comment.\n3. Click **Call customer** to phone the customer.\n\nThe box on the right shows the average rating and how many reviews got each star.",
                      "images": [
                        "img/portal-ops/fb-01-feedback.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "hrm",
      "section": "portal",
      "name": "HRM",
      "icon": "👥",
      "color": "#8B5CF6",
      "bgColor": "#F5EBFF",
      "description": "Employee role setup, permissions management, and team configurations.",
      "articles": [
        {
          "id": "employee-pin-setup",
          "title": "Employee: PIN Code & POS Role (POS Access)",
          "description": "Add the staff who use the POS: give each one a 4-digit passcode (PIN) and a POS role that controls what they can do on the POS.",
          "tags": [
            "employee",
            "pin",
            "passcode",
            "role",
            "pos",
            "staff",
            "hrm",
            "frontend"
          ],
          "icon": "🧑‍🍳",
          "intro": "**Employees** are your POS staff (frontend). They log in to the POS with a **4-digit passcode**, and their **POS role** decides what they can do on the POS, e.g. give a discount or void an item. To give someone access to the Portal (backend), add them as a **Team Member** instead.\n\n**Example used in this guide:** a cashier **Siti** at **MIPOS Cafe** with passcode **2580**.\n\nCreate the **POS role first** (Step 1), then the employee (Step 2).",
          "sections": [
            {
              "style": "accordion",
              "title": "Open HRM → Employee",
              "subtitle": "Apps menu → HRM → Employee",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Employee\"",
                      "text": "Open the apps menu at the top left and choose **HRM**.\n\n1. Click **Employee** in the left menu.\n2. The **Role** tab has your POS roles.\n3. Click **+ Create employee** to add an employee.\n4. Click **⋮** on an employee to **Update** or **Remove** them.",
                      "images": [
                        "img/hrm/em-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Create a POS Role",
              "subtitle": "What staff with this role can do on the POS",
              "icon": "🛡️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the \"Role\" tab and click \"Create role\"",
                      "text": "The list shows each role's **Operation** and **Report** permissions and its restaurants. Click **⋮** on a role to change it.",
                      "images": [
                        "img/hrm/em-02-roles.webp"
                      ]
                    },
                    {
                      "title": "Enter the role details, then click \"Create role\"",
                      "text": "1. **Name**: e.g. *Cashier*.\n2. **Restaurants**: tick the outlets this role is for, or **All**.\n3. **POS Permissions**: open **Operation**, **Report** and **Other**, and tick what this role can do, e.g. **Discount**, **Change Price**, **Void**, **Waive Service Charge**, **Payment**, **Claim Deposit**, **Resend**, **Change Payment Type**.\n4. Click **Create role**.",
                      "note": "Give each role only what it needs. For example, a cashier may not need **Void** or **Change Price**.",
                      "images": [
                        "img/hrm/em-03-role-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Create the Employee",
              "subtitle": "Name, 4-digit passcode, outlet and role",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Create employee\" and fill in the details",
                      "text": "Go back to the **Employee** tab and click **+ Create employee**.\n\n1. **Master User**: leave this off for normal staff. A master user cannot be changed on the POS and is managed under **Team members**.\n2. **Name**: e.g. *Siti*.\n3. **Passcode**: the **4-digit PIN** the employee types to log in to the POS, e.g. *2580*. Or choose the outlet first and click **Generate code**.\n4. **Outlet & Role Assignment**: choose the **Restaurant** and the employee's **Role** there. Click **+ Add another** if they work at more outlets.\n5. Click **Create**.",
                      "note": "Give every employee their own passcode, and ask them not to share it.",
                      "images": [
                        "img/hrm/em-04-create.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change or Remove an Employee",
              "subtitle": "Update the passcode, outlet or role",
              "icon": "✏️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Use the ⋮ menu on the employee",
                      "text": "- **Update employee**: change the name, passcode, outlet or role, then save.\n- **Remove employee**: when the person no longer works with you.",
                      "note": "If you see *Cannot update master user*, that person is a master user. Change them under **HRM → Team members**."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Log In on the POS",
              "subtitle": "Check the new employee can sign in",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The employee logs in with their passcode",
                      "text": "On the POS of their outlet, the employee enters their **4-digit passcode**. Their **POS role** decides which actions they can use.\n\nIf a new employee cannot log in yet, close and reopen the FeedMe POS app, then try again."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "team-member-setup",
          "title": "Team Member: Portal Access (Backend)",
          "description": "Give owners, managers or staff access to the FeedMe Portal (backend): choose the outlets they manage, what they can do in the Portal, and optionally POS access too.",
          "tags": [
            "team member",
            "portal access",
            "backend",
            "permission",
            "role",
            "hrm"
          ],
          "icon": "🧑‍💻",
          "intro": "**Team members** can log in to the **FeedMe Portal** (backend), e.g. to change the menu or check reports. Each team member uses **their own FeedMe account** (phone number or email). You choose which outlets they manage and which Portal permissions they have.\n\n**Example used in this guide:** a Portal role called **Outlet Manager**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open HRM → Team members",
              "subtitle": "Apps menu → HRM → Team members",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Team members\"",
                      "text": "1. Click **Team members** in the HRM left menu.\n2. The **Roles** tab has your Portal permission roles.\n3. Click **+ Add member** to add a team member.\n4. **Permission** shows how many Portal permissions each member has, and **POS Access** shows if they can also use the POS.\n5. Click **⋮** to **Update** or **Remove** a member.",
                      "images": [
                        "img/hrm/tm-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Create a Portal Role (Optional)",
              "subtitle": "A ready-made set of Portal permissions",
              "icon": "🛡️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the \"Roles\" tab, click \"Create role\", then \"Create\"",
                      "text": "A role saves time when several members need the same permissions.\n\n1. **Role name**: e.g. *Outlet Manager*.\n2. **Include permissions from other roles** (optional): copy the permissions of roles you already have.\n3. **Permissions**: tick what this role can do in each area, e.g. **Inventory**, **HRM**, **CRM**, **Payment** and **Menu**. Some areas have **Manage**, **View** and **Edit** columns.\n4. Click **Create**.",
                      "images": [
                        "img/hrm/tm-04-role.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Add the Team Member",
              "subtitle": "Find them by phone number or email",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Add member\", search for the person, then click \"Add\"",
                      "text": "1. Choose **Phone number** or **Email**, and type the phone number or email of the person's FeedMe account.\n2. Click **Search user** and check that the right person shows.\n3. Click **Add**.",
                      "note": "The person needs a FeedMe account with that phone number or email. Ask them for the exact number or email they sign in with.",
                      "images": [
                        "img/hrm/tm-02-add.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Set Where They Work and What They Can Do",
              "subtitle": "Outlets, POS access and Portal access",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click ⋮ → \"Update member\" and set their access",
                      "text": "1. **Where they work**: the **restaurants** and **warehouses** they can manage, and the **POS roles** they can be given.\n2. **POS access** (optional): turn on to let them use the POS too. Pick the restaurants, their POS role and a passcode.\n3. **Portal access**: turn on, then choose a **Permission Role** (from Step 1), or tick permissions one by one under Inventory, HRM, CRM, Payment and more.\n4. Click **Update**.",
                      "note": "When someone should no longer use the Portal, click **⋮ → Remove member**.",
                      "images": [
                        "img/hrm/tm-03-member.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-access-codes",
          "title": "POS Access Codes (Single-Use Approval Codes)",
          "description": "Create single-use codes that approve sensitive POS actions such as a refund, a void or opening the cash drawer, and revoke codes you no longer need.",
          "tags": [
            "pos access",
            "access code",
            "approval",
            "refund",
            "void",
            "open drawer",
            "hrm"
          ],
          "icon": "🔑",
          "intro": "**POS Access codes** are **single-use codes** that approve sensitive actions on the POS, such as a **refund**, a **void** or **opening the cash drawer**. Each code works **once**.\n\n**Example used in this guide:** three codes named **Refund - Cashier 1** that allow **Void item / bill** and **Refund**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open HRM → POS Access",
              "subtitle": "Apps menu → HRM → POS Access",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"POS Access\"",
                      "text": "1. Click **POS Access** in the HRM left menu.\n2. Click **+ Create Access Codes** to make new codes.\n3. Each row shows the **code** (click the copy icon to copy it), its name, the actions it allows and the outlet.\n4. **Status**: **Active** = not used yet, **Used** = already used.\n5. **Revoke** cancels an active code, so it can no longer be used.",
                      "note": "Use the **Action**, **Restaurant** and **Status** filters, or the search box, to find a code.",
                      "images": [
                        "img/hrm/pa-01-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Create Access Codes",
              "subtitle": "Name, outlet, allowed actions and how many",
              "icon": "➕",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Fill in the details, then click \"Create\"",
                      "text": "1. **Name**: who or what the codes are for, e.g. *Refund - Cashier 1*.\n2. **Restaurant**: the outlet where the codes work.\n3. **Actions**: tick what the codes can approve: **Resend to kitchen**, **Open drawer**, **Open / Close counter**, **Apply discount**, **Input Custom Price**, **Void item / bill**, **Change payment method**, **Refund**.\n4. **Number of codes**: how many codes to make, e.g. *3*.\n5. Click **Create**.",
                      "images": [
                        "img/hrm/pa-02-create.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Use and Manage the Codes",
              "subtitle": "Give a code, then check its status",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Give a code when approval is needed",
                      "text": "Copy a code from the list and give it to the staff member. When the POS asks for approval for one of the allowed actions, they enter the code. After it is used, its status changes to **Used**.\n\nClick **Revoke** on codes you no longer need, e.g. when a staff member leaves.",
                      "note": "Keep codes private, like a password. Anyone with an active code can do the allowed actions once."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "scheduling-guide",
          "title": "Scheduling: Plan Staff Shifts (Premium)",
          "description": "Plan your team's weekly shifts: set opening hours, staffing needs, positions, team and days off, let Auto-Schedule fill the week, then publish. Also covers pay rates, overtime limits, working hours and positions.",
          "tags": [
            "scheduling",
            "schedule",
            "shift",
            "roster",
            "auto-schedule",
            "positions",
            "overtime",
            "premium",
            "hrm"
          ],
          "icon": "📅",
          "intro": "**Scheduling** is a **Premium** feature in **HRM** for planning your team's weekly shifts. You tell FeedMe how your outlet runs, **Auto-Schedule** drafts the week, you check it, then **Publish**. Nothing is published until you do.\n\n**Example used in this guide:** the outlet **MIPOS Cafe**, needing **2 people** on every open day.\n\nIn the HRM left menu, **Scheduling** has three pages: **Schedule**, **General Settings** and **Positions**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Schedule",
              "subtitle": "HRM → Scheduling → Schedule",
              "icon": "🧭",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Scheduling → Schedule\"",
                      "text": "Open **HRM** from the apps menu, then click **Scheduling → Schedule**. The first time, a **Welcome to Scheduling** window appears: click **Set up scheduling**, or **Skip for now**.\n\n1. **Change week**: the ‹ › arrows, the date, and **Today**.\n2. **View & outlet**: **Employee view** / **Weekly**, and the outlet.\n3. **Auto-Schedule**: fills the week with shifts, based on your setup.\n4. **Publish**: sends the schedule to your team.\n5. **Scheduling settings**: the gear icon.\n6. **Set up scheduling**: starts the 6 setup steps (next section).",
                      "note": "**Actions** and **Share** at the top have more options, e.g. sharing the schedule.",
                      "images": [
                        "img/hrm-scheduling/sh-08-toolbar.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Set Up Scheduling (6 Steps)",
              "subtitle": "Opening hours, staffing, positions, team, availability, review",
              "icon": "🛠️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Step 1: When are you open?",
                      "text": "Your opening hours are filled in from **Restaurant Info**.\n\n1. The **6 steps** are shown at the top.\n2. Check the **opening hours** for each day. Leave closed days empty.\n3. Click **+ Add session** for split hours, e.g. lunch and dinner.\n4. Click **Continue**.",
                      "images": [
                        "img/hrm-scheduling/sh-02-hours.webp"
                      ]
                    },
                    {
                      "title": "Step 2: Staffing demand",
                      "text": "1. **Positions** (optional): add the positions a shift needs, e.g. **+ Cashier** or **+ Barista**. Without positions, anyone can cover a shift.\n2. **Pick a day**.\n3. Set the **time range** and how many people it **Needs**, e.g. *2*. Click **+ Add time range** for busy periods.\n4. **Copy** the day to **Every open day**, **Mon–Fri** or **Sat–Sun**.\n5. Click **Continue**.",
                      "note": "Set the demand for at least one day, or you cannot continue. Auto-Schedule fills the week to these numbers.",
                      "images": [
                        "img/hrm-scheduling/sh-03-demand.webp"
                      ]
                    },
                    {
                      "title": "Step 3: Positions",
                      "text": "1. **Your positions**: the positions from Step 2 are already here. Add any others.\n2. **Who works each position**: click **+ Assign employees**. A person can have one main position and other positions they also cover.\n3. Click **Continue**.",
                      "images": [
                        "img/hrm-scheduling/sh-04-positions.webp"
                      ]
                    },
                    {
                      "title": "Step 4: Team",
                      "text": "1. Tick the **employees** to schedule. Add their **mobile number** so they can be invited to see their schedule in the **FeedMe OS app**.\n2. Choose **Full time** or **Part time**.\n3. Enter **hours per week** and **pay** (optional).\n4. Click **Continue**, or **Skip for now**.",
                      "images": [
                        "img/hrm-scheduling/sh-05-team.webp"
                      ]
                    },
                    {
                      "title": "Step 5: Availability",
                      "text": "1. Full-timers work on every open day. **Tap the days** each person has **off**.\n2. Click **Continue**, or **Skip for now**.",
                      "images": [
                        "img/hrm-scheduling/sh-06-availability.webp"
                      ]
                    },
                    {
                      "title": "Step 6: Review and create the schedule",
                      "text": "1. Check each part. Click **Edit** on a line to change it.\n2. Click **Create schedule**.\n\nNothing is published until you click **Publish** on the Schedule page.",
                      "note": "Click **I'll do this later** (top right) to leave the setup and finish it another time.",
                      "images": [
                        "img/hrm-scheduling/sh-07-review.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Fill, Check and Publish the Week",
              "subtitle": "Auto-Schedule, adjust, Publish",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "On the Schedule page",
                      "text": "1. Click **Auto-Schedule** to fill the week with shifts.\n2. Check the shifts and adjust anything that needs changing.\n3. Click **Publish** so your team can see their schedule. Use **Share** to send it.\n\nUse the ‹ › arrows to plan the next week."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "General Settings: Pay Rates, Overtime & Working Hours",
              "subtitle": "Scheduling → General Settings",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Pay rates",
                      "text": "1. Click **General Settings** under Scheduling.\n2. **Outlet**: these settings are for one outlet. **Clone setup to…** copies them to other outlets.\n3. Tabs: **Pay rates**, **Overtime** and **Working hours**.\n4. **Overtime rate**: the pay multiplier for overtime hours, e.g. **1.5×** on a normal day, **2×** on an off day and **3×** on a public holiday.\n5. **Regular rate**: the multiplier for ordinary hours on an **off day** (e.g. **1×**) or a **public holiday** (e.g. **2×**).",
                      "note": "These are starting values. Check the rates with your HR or the labour rules that apply to you.",
                      "images": [
                        "img/hrm-scheduling/sh-09-pay.webp"
                      ]
                    },
                    {
                      "title": "Overtime",
                      "text": "**Monthly OT cap**: the most overtime hours one person can work in a month, e.g. **104**. Auto-Schedule never goes over it.",
                      "images": [
                        "img/hrm-scheduling/sh-10-overtime.webp"
                      ]
                    },
                    {
                      "title": "Working hours",
                      "text": "The default **min hours per day**, **max hours per day** (e.g. **8**) and **max hours per week** (e.g. **45**) for employees who do not have their own setting.",
                      "images": [
                        "img/hrm-scheduling/sh-11-hours.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Positions",
              "subtitle": "Scheduling → Positions",
              "icon": "🏷️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add a position and choose who can work it",
                      "text": "Positions are the jobs your staff do, e.g. *FOH*, *Kitchen*, *Cashier* or *Barista*. The same list is used for every outlet.\n\n1. Click **Positions** under Scheduling.\n2. Click **+ Add position** and type the **Position name**, e.g. *Barista*.\n3. **Tick the employees** who can work this position, or click **Select all**.\n4. Click **Add position**, or **Save & add another**.",
                      "images": [
                        "img/hrm-scheduling/sh-12-position.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "inventory",
      "section": "portal",
      "name": "Inventory",
      "icon": "📦",
      "color": "#16A34A",
      "bgColor": "#DCFCE7",
      "description": "Track ingredient stock: units, ingredients, recipes, purchases, stock adjustments and stock history.",
      "articles": [
        {
          "id": "inventory-setup-guide",
          "title": "Inventory Guide: Ingredients, Recipes, Purchases & Stock",
          "description": "Set up FeedMe Inventory from start to finish: units, ingredients, recipes, linking them to menu items, publishing, suppliers, purchase orders, stock adjustments and stock history.",
          "tags": [
            "inventory",
            "stock",
            "ingredient",
            "recipe",
            "unit",
            "purchase",
            "supplier",
            "wastage",
            "stock adjustment",
            "publish"
          ],
          "icon": "📦",
          "intro": "**What Inventory does:** you list the ingredients you buy and say how much of each one a menu item uses. FeedMe then deducts the stock every time that item is sold on the POS.\n\n**Example used in this guide:** a **Whole Chicken** ingredient, bought by the **kg** from **ABC Poultry Sdn Bhd**. One **Roasted Chicken (Half)** uses **750 g** of it.\n\nEverything is in the **FeedMe Portal → Inventory**. The first time, follow the sections in order: **Unit → Ingredient → Recipe → Link to menu → Publish → Supplier → Purchase → Stock**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Inventory",
              "subtitle": "Where to find it and what each menu does",
              "icon": "📦",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click the app menu at the top left and choose \"Inventory\"",
                      "text": "In the FeedMe Portal, click the **⋮⋮⋮** button at the top left (it shows the name of the app you are in, e.g. *Report*). Then click **Inventory**.",
                      "images": [
                        "img/inventory-guide/inv-01-open.webp"
                      ]
                    },
                    {
                      "title": "Know the menus on the left",
                      "text": "| Menu | What it is for |\n|---|---|\n| **Stock → Stock Balance** | The current stock of every ingredient at each outlet. Adjust stock and see its history here. |\n| **Closing → Closing history** | Past stock counts (closings) and the automatic daily stock snapshots. |\n| **Ingredient** | The things you buy and count, e.g. *Whole Chicken*, *Takeaway Box*. |\n| **Recipe** | A saved list of ingredients you can reuse, e.g. one half-chicken portion. |\n| **Unit** | Units of measure (kg, g, pcs…) and how they convert. |\n| **Order → Purchase/Transfer in** | Buy stock from a supplier, or request stock from another outlet or warehouse. |\n| **Order → Transfer out** | Stock that other outlets have requested from this outlet. |\n| **Supplier / Warehouse** | Your suppliers and your central warehouses. |\n| **Publish** | Send your inventory changes to your outlets (POS and Inventory app). |",
                      "note": "Menus with a **Premium** tag (Wastage template, Unit Cost History, Closing template, Closing draft and Order → Template) need the Premium plan. See **Premium Features** at the bottom of this page."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Create a Unit",
              "subtitle": "The unit you count stock in, e.g. kg, and smaller units like g",
              "icon": "📏",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Unit and click \"Add unit\"",
                      "text": "Open **Unit** on the left menu and click **+ Add unit** at the top right. The list shows the units you already have.",
                      "images": [
                        "img/inventory-guide/inv-02-unit-list.webp"
                      ]
                    },
                    {
                      "title": "Enter the unit, add a measurement, then click \"Add\"",
                      "text": "1. **Name** and **Symbol** (required): the main unit you count stock in, e.g. *Kilogram* / *kg*.\n2. **Precision**: how many decimal places to show, e.g. **3** shows *19.500 kg*.\n3. Click **+ Add measurement** to add another unit for the same item, with its **Conversion**: *1 measurement unit = ? main units*. Example: *Gram* / *g* with Conversion **0.001** (the Portal shows *1 Gram is equal to 0.001 kg*).\n4. Click **Add**.",
                      "note": "Measurements let you buy in one unit and use another, e.g. buy chicken by the **kg** but use **750 g** per plate. Another example: main unit *Bottle*, measurement *Carton* with Conversion **24** (1 carton = 24 bottles).",
                      "images": [
                        "img/inventory-guide/inv-03-unit-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Add Ingredients",
              "subtitle": "Everything you buy and want to track",
              "icon": "🧺",
              "tone": "green",
              "phases": [
                {
                  "label": "Option A",
                  "title": "Add one ingredient at a time",
                  "steps": [
                    {
                      "title": "Go to Ingredient and click \"Add ingredient\"",
                      "text": "Open **Ingredient** on the left menu and click **+ Add ingredient**.",
                      "images": [
                        "img/inventory-guide/inv-04-ingredient-list.webp"
                      ]
                    },
                    {
                      "title": "Fill in the ingredient, then click \"Add\"",
                      "text": "1. **Code** and **Name** (required): e.g. `ING001` / *Whole Chicken*.\n2. **Unit**: the unit you count this ingredient in. The list shows each unit with its measurements under it. Type in the search box to find it, e.g. *Kilogram (kg)*.\n3. **Valuation method**: *Weighted average (WAVG)*. The cost is averaged over your purchases.\n4. **Price per unit**: what one unit costs you, e.g. **RM 12 / kg**. Purchase orders use this to calculate the total.\n5. **Alert threshold** (BETA): sets the colour of **Days remaining** on the Stock Balance page. By default it turns **red** at 6 days or less, **amber** at 14 days or less, and **green** above that.\n6. Click **Add**.",
                      "note": "Turn on **Convertible** only if this ingredient is made from other recipes or ingredients (e.g. a sauce you prepare yourself).",
                      "images": [
                        "img/inventory-guide/inv-05-ingredient-form.webp"
                      ]
                    },
                    {
                      "title": "Edit an ingredient later",
                      "text": "Click the ingredient in the list to open it. You can change its details and click **Save**. The edit page also has:\n\n- **Inactive**: turn on to stop the ingredient from being picked in purchase or transfer orders.\n- **Binded items**: shows which recipes and menu items use this ingredient, and how much."
                    }
                  ]
                },
                {
                  "label": "Option B",
                  "title": "Import many ingredients from Excel",
                  "steps": [
                    {
                      "title": "Click \"Import\", download the template, fill it in and upload it",
                      "text": "1. On the **Ingredient** page, click **Import**.\n2. Click **Download template** and fill in your ingredients in Excel.\n3. Click **Select file** and choose the filled file (**.xlsx** only).\n4. Click **Import**.",
                      "note": "Click **Export** on the Ingredient page to download your current ingredient list, e.g. to check it or as a starting point.",
                      "images": [
                        "img/inventory-guide/inv-06-ingredient-import.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Create a Recipe (Optional)",
              "subtitle": "A saved list of ingredients you can reuse on many menu items",
              "icon": "📋",
              "tone": "amber",
              "text": "A recipe is a portion you use again and again, e.g. *Half Roasted Chicken = 750 g Whole Chicken*. Link the recipe to every menu item that uses it. If you change the recipe later, all those menu items follow.\n\nIf a menu item uses its own ingredients only, you can skip this step and link the ingredients straight to the menu item (Step 4).",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Recipe and click \"Add recipe\"",
                      "text": "Open **Recipe** on the left menu and click **+ Add recipe**.",
                      "images": [
                        "img/inventory-guide/inv-07-recipe-list.webp"
                      ]
                    },
                    {
                      "title": "Name the recipe, click \"Link ingredient\" and tick the ingredients",
                      "text": "Type the **Recipe** name, e.g. *Half Roasted Chicken*. Click **Link ingredient**, search for the ingredient, tick it and click **Confirm**.\n\nUse **Link recipe** if this recipe includes another recipe.",
                      "images": [
                        "img/inventory-guide/inv-08-recipe-pick.webp"
                      ]
                    },
                    {
                      "title": "Choose the unit, type the amount, then click \"Add\"",
                      "text": "For each ingredient, **first choose the unit** (e.g. **g**), **then type the amount** (e.g. **750**). The Portal shows the amount in the main unit under the box (*= 0.75 kg*).\n\nClick **Add** to save the recipe.",
                      "note": "Always choose the unit before typing the amount. If you type **750** while the unit is **kg** and then change to **g**, the Portal converts it to **750000 g**.",
                      "images": [
                        "img/inventory-guide/inv-09-recipe-form.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Link Ingredients to a Menu Item",
              "subtitle": "Tell FeedMe what to deduct when the item is sold",
              "icon": "🔗",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the product in Menu → Products and find \"Inventory\"",
                      "text": "Switch to the **Menu** app (top-left app menu), open **Products** and click the product, e.g. *Roasted Chicken (Half)*. Scroll down to **Inventory** and click the **pencil** on the product row.",
                      "note": "**Product threshold for online orders** (just below Inventory): when the stock for this item reaches this number or less, you are asked to remove it from online ordering.",
                      "images": [
                        "img/inventory-guide/inv-10-product-inventory.webp"
                      ]
                    },
                    {
                      "title": "Link a recipe or ingredients, then click \"Add\"",
                      "text": "1. Click **Link recipe**, tick the recipe (e.g. *Half Roasted Chicken*) and click **Confirm**.\n2. Set how many portions of the recipe one item uses, e.g. **1**.\n3. Or click **Link ingredient** to add ingredients directly, each with its own amount and unit.\n4. Click **Add**.",
                      "images": [
                        "img/inventory-guide/inv-11-product-link.webp"
                      ]
                    },
                    {
                      "title": "Click \"Update\", then publish the menu",
                      "text": "Click **Update** at the top right of the product page to save it. Then go to **Menu → Publish** and publish the menu so the POS gets the change."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 5: Publish Inventory to Your Outlets",
              "subtitle": "Saved changes do not reach your outlets until you publish",
              "icon": "🚀",
              "tone": "red",
              "text": "! Since **20 Nov 2026**, saving ingredients, recipes or units **no longer sends them to your outlets automatically**. You must publish them.\n\nUntil you publish to an outlet, new ingredients cannot be added to that outlet's purchase or transfer orders, and the outlet keeps the old version of your ingredients and recipes.",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Publish and publish the outlets that are \"Outdated\"",
                      "text": "Open **Publish** on the left menu and stay on the **Inventory** tab. Each outlet (and warehouse) shows a **Status**:\n\n- **Up to date**: the outlet has your latest changes.\n- **Outdated**: there are changes it has not received yet.\n\nClick the **publish** icon on an outlet's row, or **Publish to all locations** at the top right. The number on **Publish** in the left menu shows how many locations are outdated.",
                      "images": [
                        "img/inventory-guide/inv-12-publish.webp"
                      ]
                    },
                    {
                      "title": "Check the location and click \"Publish\"",
                      "text": "The Portal shows the locations you are publishing to. Click **Publish**. The outlet's status changes to **Up to date**, and **Last change** shows who published it and when.\n\nClick the **history** icon on a row to see past publishes for that outlet.",
                      "note": "**Closing Template** and **Wastage Template** (Premium) are published separately on their own tabs. After publishing, **publish your menu or restart the POS** so the changes show on the POS.",
                      "images": [
                        "img/inventory-guide/inv-12b-publish-confirm.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 6: Add Suppliers and Warehouses",
              "subtitle": "Who you buy from, and where you keep central stock",
              "icon": "🚚",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Supplier and click \"Add supplier\"",
                      "text": "Open **Supplier** on the left menu and click **+ Add supplier**.",
                      "images": [
                        "img/inventory-guide/inv-13-supplier-list.webp"
                      ]
                    },
                    {
                      "title": "Fill in the supplier's details and click \"Add\"",
                      "text": "1. **Company name** and **Registration no.** (required).\n2. **Address**: Line 1, City, Postal code, State and Country are required.\n3. **Contact**: the person in charge (**PIC**) and their **Phone number** are required. Email is optional.\n4. Click **Add**.",
                      "note": "**Supply items** (Premium, BETA) lets you set this supplier's own price for each ingredient. It replaces the ingredient's price per unit on purchase orders from this supplier.",
                      "images": [
                        "img/inventory-guide/inv-14-supplier-form.webp"
                      ]
                    },
                    {
                      "title": "Warehouses (if you have a central store)",
                      "text": "Open **Warehouse** and click **+ Add warehouse**. The form is like the supplier form (company name, registration no., address and phone number).\n\nA warehouse holds stock like an outlet. It is listed on the **Publish** page, and outlets can request stock from it (see **Request Stock from Another Outlet or Warehouse**)."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 7: Buy Stock with a Purchase Order",
              "subtitle": "Create, confirm and close a purchase from a supplier",
              "icon": "🛒",
              "tone": "green",
              "phases": [
                {
                  "label": "Part 1",
                  "title": "Create the purchase order",
                  "steps": [
                    {
                      "title": "Go to Order → Purchase/Transfer in and click \"Create transfer\"",
                      "text": "Open **Order → Purchase/Transfer in** on the left menu. Check the outlet at the top left is the one receiving the stock, then click **+ Create transfer**.",
                      "images": [
                        "img/inventory-guide/inv-15-purchase-list.webp"
                      ]
                    },
                    {
                      "title": "Choose the supplier, add the items and click \"Save\"",
                      "text": "1. **Type**: *Purchase*.\n2. **Purchase from**: the supplier, e.g. *ABC Poultry Sdn Bhd*.\n3. **Reference** (optional): the supplier's invoice or DO number, e.g. `INV-1001`. **Remark** is optional too.\n4. Click **+ Add Item**, tick the ingredients and click **Confirm**.\n5. For each item, type the **Amount** and choose its unit, e.g. **20 kg**. **Total (RM)** is worked out from the ingredient's price per unit (20 × RM12 = **RM240.00**). Click the pencil to change it.\n6. Click **Save**. The order is saved as a **Draft**.",
                      "note": "**Stock balance** (switch above the items) shows how much stock the outlet has now. **Forecast stock** (BETA) suggests what to order: enter the number of days to cover and click **Generate**. It replaces the items you have already added.",
                      "images": [
                        "img/inventory-guide/inv-16-purchase-form.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Part 2",
                  "title": "Confirm the order",
                  "steps": [
                    {
                      "title": "Open the draft and click \"Confirm draft\"",
                      "text": "Click the order in the list to open **Order details**. Check the supplier, items and total, then click **Confirm draft**.\n\nItems show *received / ordered*, e.g. **0/20 kg** before anything arrives.",
                      "note": "Click **Cancel draft** if you do not need the order any more.",
                      "images": [
                        "img/inventory-guide/inv-17-purchase-draft.webp"
                      ]
                    },
                    {
                      "title": "Click \"Confirm draft\" again to confirm",
                      "text": "The order **cannot be changed after you confirm it**. Click **Confirm draft**. The status changes to **Receiving**.",
                      "images": [
                        "img/inventory-guide/inv-18-purchase-confirm.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Part 3",
                  "title": "Receive the goods and close the order",
                  "steps": [
                    {
                      "title": "The outlet receives the delivery",
                      "text": "While the order is **Receiving**, the quantity that actually arrives is recorded when the delivery is received at the outlet. There is no box to type the received quantity on this Portal page. Deliveries recorded for the order are listed on its **Delivery history** tab.\n\nUse the **⋮** menu on the order row to see **Details** or **Print** the order.",
                      "images": [
                        "img/inventory-guide/inv-19-purchase-receiving.webp"
                      ]
                    },
                    {
                      "title": "Click \"Mark completed\" to close the order",
                      "text": "When nothing more will arrive, click **Mark completed**, then **Mark received**. The order changes to **Completed** and can no longer be changed.",
                      "note": "**Mark completed does not add stock.** It only closes the order. Only quantities recorded as received are added. If goods arrived but were not received, add them with a **Stock adjustment** (type *Purchase*) instead.",
                      "images": [
                        "img/inventory-guide/inv-20-purchase-mark-received.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Request Stock from Another Outlet or Warehouse",
              "subtitle": "Move stock between your own locations",
              "icon": "🔁",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Create a transfer with Type \"Transfer\"",
                      "text": "In **Order → Purchase/Transfer in**, click **+ Create transfer** and choose:\n\n1. **Type**: *Transfer*.\n2. **Transfer from**: the outlet or warehouse that will send the stock.\n3. Click **+ Add Item**, add the items and amounts, then click **Save**.\n\nThe sending location sees the request on its **Order → Transfer out** page.",
                      "images": [
                        "img/inventory-guide/inv-26-transfer-request.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Check Stock Balance and History",
              "subtitle": "How much you have, how long it will last, and what changed",
              "icon": "📊",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Stock → Stock Balance",
                      "text": "1. **Location**: choose the outlet or warehouse to view.\n2. **Balance**: the current stock. Click it to see the same stock in the other units, e.g. *19.5 kg = 19500 g*.\n3. **Days remaining** (BETA): about how many days the stock will last, coloured by the ingredient's alert threshold. It shows *No data* until the item has usage.\n4. **Stock adjustment**: add or remove stock (see the next section).\n5. **Refresh Balance**: recalculates the balances, e.g. after a backdated adjustment.\n6. **⋮ → History**: see every stock movement for the ingredient.",
                      "note": "Use **Export** to download the stock list, and **Refresh** to reload the page.",
                      "images": [
                        "img/inventory-guide/inv-23-stock-balance.webp"
                      ]
                    },
                    {
                      "title": "Read the ingredient's history",
                      "text": "Choose the **date range** at the top. The **Stock summary** shows:\n\n- **Stock in**: purchases, receives, extra and returns.\n- **Stock out**: sales, requests, usage, wastage, lost, damage and theft.\n- **Other**: closings and conversions.\n- **Balances**: the balance at the first and last adjustment, and at the last closing.\n\nScroll down for each day's movements. **Costing** needs the Premium plan.",
                      "images": [
                        "img/inventory-guide/inv-24-stock-history.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Adjust Stock (Opening Stock, Wastage, Damage)",
              "subtitle": "Add or remove stock without a purchase order",
              "icon": "⚖️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Click \"Stock adjustment\" and add the items",
                      "text": "On **Stock → Stock Balance**, choose the location and click **Stock adjustment**.\n\n1. **Remark** (optional): why you are adjusting, e.g. *Opening stock count*.\n2. Click **+** next to **Adjusted items**, tick the ingredients and click **Confirm**.\n3. **Type**: the reason for each item (see the table below).\n4. **Amount** and **Unit**: e.g. **20 kg**.\n5. **Stock after adjustment** shows the new balance before you save.\n6. Click **Confirm**.\n\n| Type | Effect on stock |\n|---|---|\n| **Purchase**, **Extra** | Adds stock (e.g. opening stock, goods found) |\n| **Wastage**, **Damage**, **Lose**, **Theft** | Removes stock |",
                      "images": [
                        "img/inventory-guide/inv-21-stock-adjust.webp"
                      ]
                    },
                    {
                      "title": "Example: record wastage",
                      "text": "Choose **Type** *Wastage* and enter the amount, e.g. **0.5 kg**. **Stock after adjustment** shows the lower balance in red (*20 kg → 19.5 kg*). Click **Confirm**.",
                      "note": "Turn on **Backdate adjustment** to record the change at a past date and time. The live balance does not update straight away. Click **Refresh Balance** to recalculate it.",
                      "images": [
                        "img/inventory-guide/inv-22-stock-wastage.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Closing History and Daily Snapshots",
              "subtitle": "Past stock counts and end-of-day balances",
              "icon": "🗓️",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Go to Closing → Closing history",
                      "text": "- **Closings**: stock counts (closings) done for the outlet, with the date, time and where they were created from. Shows the last 30.\n- **Snapshots**: the stock balance saved automatically at the end of each day (11:59:59 PM). Shows the last 30, based on adjustments from the last 60 days.\n\nClick a row to see the balance of each ingredient at that time. Some columns need the Premium plan.",
                      "images": [
                        "img/inventory-guide/inv-25-closing-history.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Premium Features",
              "subtitle": "Menus that need the Premium plan",
              "icon": "⭐",
              "tone": "purple",
              "text": "These menus show an **Upgrade to premium plan** message on the basic plan. Click **Compare plans** in that message to see the plans.\n\n| Feature | What it does |\n|---|---|\n| **Stock → Wastage template** | Create reusable wastage-adjustment templates. |\n| **Stock → Unit Cost History** | Review unit-cost history and costing changes. |\n| **Closing → Closing template** | Set up reusable stock-closing templates. |\n| **Closing → Closing draft** | Prepare and continue draft stock closings. |\n| **Order → Template** | Create reusable purchase-order and transfer templates. |\n| **Supplier → Supply items** | Set a supplier's own price for each ingredient. |\n| **Stock history → Costing** | See costing in an ingredient's history. |"
            },
            {
              "style": "accordion",
              "title": "Common Problems",
              "subtitle": "Quick fixes",
              "icon": "🔧",
              "tone": "red",
              "text": "| Problem | What to do |\n|---|---|\n| A new ingredient is missing when you click **Add Item** in a purchase or transfer order | Publish inventory to that outlet (**Step 5**). |\n| Stock does not go down when the item is sold | Check the product's **Inventory** link (**Step 4**), click **Update**, publish the menu, publish inventory (**Step 5**), then restart the POS. |\n| A recipe amount is 1000 times too big (e.g. 750000 g) | Open the recipe, choose the unit first, then type the amount again, and save. |\n| I marked a purchase order completed but the stock did not go up | **Mark completed** only closes the order. Add the stock with a **Stock adjustment**, type *Purchase*. |\n| **Days remaining** shows *No data* | It needs usage history for the item. It is a BETA feature. |\n| **Settings** says *Please contact an administrator* | Ask your account administrator or FeedMe support to change inventory settings. |"
            }
          ]
        },
        {
          "id": "inventory-closing-history",
          "title": "Inventory: Closing History & Daily Stock Snapshots",
          "description": "See past stock closings and each ingredient's balance at that time, and the daily stock snapshots of the last 30 days.",
          "tags": [
            "inventory",
            "closing",
            "closing history",
            "stock closing",
            "snapshot",
            "stock balance",
            "stock take"
          ],
          "icon": "📦",
          "intro": "**Closing history** keeps every stock closing of the outlet, with each ingredient's balance at that moment. **Snapshots** keep a copy of the stock every day.\n\n> **Closing template** and **Closing draft** are Premium features.\n\nFor ingredients, recipes, purchases and stock adjustments, see [Inventory Guide](https://feedme-wiki.mipos.me/?article=inventory-setup-guide).",
          "sections": [
            {
              "style": "accordion",
              "title": "Closings",
              "subtitle": "Inventory → Closing → Closing history",
              "icon": "📦",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "The list of closings",
                      "text": "In FeedMe Portal open **Inventory → Closing → Closing history** and choose the outlet. The **Closings** tab shows the last 30 closings with their date and time. Click a row to see it.",
                      "images": [
                        "img/portal-ops/iv-cl-01-closings.webp"
                      ]
                    },
                    {
                      "title": "Closing details",
                      "text": "The details show the **Closing ID**, the date and the **Ingredient Balances**: each ingredient's balance at that closing. Some columns, such as costing, are Premium.",
                      "images": [
                        "img/portal-ops/iv-cl-02-detail.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Daily Snapshots",
              "subtitle": "The Snapshots tab",
              "icon": "🗓️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "One snapshot per day",
                      "text": "The **Snapshots** tab shows the last 30 daily stock snapshots, made from the stock adjustments of the last 60 days. Click a row to see the stock on that day.",
                      "images": [
                        "img/portal-ops/iv-cl-03-snapshots.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "inventory-warehouse-transfer",
          "title": "Inventory: Warehouses & Transfer Out",
          "description": "Add a warehouse (company, address and contact) and see the stock transferred out of an outlet.",
          "tags": [
            "inventory",
            "warehouse",
            "transfer out",
            "stock transfer",
            "central kitchen",
            "add warehouse"
          ],
          "icon": "🏭",
          "intro": "A **warehouse** is a place that holds stock, e.g. a central store. **Transfer out** lists stock sent from an outlet to another place.\n\n> **Order → Template** (reusable purchase-order and transfer templates) is a Premium feature.",
          "sections": [
            {
              "style": "accordion",
              "title": "Warehouses",
              "subtitle": "Inventory → Warehouse",
              "icon": "🏭",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Your warehouses",
                      "text": "In FeedMe Portal open **Inventory → Warehouse**. The list shows each warehouse with its contact, email and address. Click **Add warehouse**.",
                      "images": [
                        "img/portal-ops/iv-wh-01-list.webp"
                      ]
                    },
                    {
                      "title": "Add a warehouse",
                      "text": "Fill in:\n1. **Company name** and **Registration no.**\n2. **Address:** line 1, city, postal code, state and country (**Add coordinate** is optional).\n3. **Contact:** phone number and email (optional).\n4. Click **Add**.",
                      "images": [
                        "img/portal-ops/iv-wh-02-add.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Transfer Out",
              "subtitle": "Inventory → Order → Transfer out",
              "icon": "🚚",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "See what was sent out",
                      "text": "Open **Inventory → Order → Transfer out**. Choose the **outlet** and **dates**, or use **Filter**. Each transfer shows where the stock went (**Transfer to**), the number of items, the reference and the status.",
                      "images": [
                        "img/portal-ops/iv-to-01-transfer-out.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "report",
      "section": "portal",
      "name": "Report",
      "icon": "📊",
      "color": "#7C3AED",
      "bgColor": "#EDE9FE",
      "description": "Check sales reports for any day, period or outlet, and download or email them.",
      "articles": [
        {
          "id": "report-check",
          "title": "Check Sales Reports in FeedMe Portal",
          "description": "Open the Report app to see sales for any day or period and outlet, open ready-made reports like Daily sales, and download or email them.",
          "tags": [
            "report",
            "sales report",
            "daily sales",
            "overview",
            "summary",
            "close up",
            "download report",
            "email report",
            "top products",
            "hourly sales",
            "laporan"
          ],
          "icon": "📊",
          "intro": "Use **Report** in FeedMe Portal to check sales for any day or period, for one outlet or all outlets.\n\n> The POS also prints a report when you close the counter, see [POS V7: Log In, Open & Close the Counter](https://feedme-wiki.mipos.me/?article=pos-v7-counter).",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open Report",
              "subtitle": "Apps menu → Report",
              "icon": "📊",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the Report app",
                      "text": "In FeedMe Portal click the **apps menu** (top left) and choose **Report**.",
                      "images": [
                        "img/portal-ops/rp-01-apps-report.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: The Overview",
              "subtitle": "Outlets, dates and the main numbers",
              "icon": "📈",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose outlets and dates",
                      "text": "1. **Outlets:** choose one or more outlets.\n2. **Date range:** pick a preset such as *Today*, *Yesterday*, *Last 7 days* or *Last month*, or pick dates on the calendar, then click **Apply**.\n\nThe cards show **Sales**, **Bill Count**, **Item Count** and **Discount**, with the change from the previous period. Below are **Outlet Sales**, **Top Products** and **Hourly sales**. **Download** saves the overview.",
                      "images": [
                        "img/portal-ops/rp-02-overview.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Open a Report",
              "subtitle": "Ready-made reports",
              "icon": "📋",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Pick a report",
                      "text": "Click **Report** on the left. You get ready-made reports such as **Summary**, **Daily sales**, **Close up**, **Hourly sales**, **Receipt**, **Discount**, **Drawer**, **Counter** and **Timesheet**. Search by name, then click the report.",
                      "images": [
                        "img/portal-ops/rp-03-report-list.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 4: Choose Dates, Download or Email",
              "subtitle": "Inside the report",
              "icon": "⬇️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Use the report",
                      "text": "1. Set the **date range** (and outlets) the same way as the Overview.\n2. **Download** saves the report to your computer.\n3. **Send Email** sends it by email.\n\nThe **Grand total** row is the total for the whole period.",
                      "images": [
                        "img/portal-ops/rp-04-daily-sales.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "portal-payment",
      "section": "portal",
      "name": "Payment",
      "icon": "💳",
      "color": "#0EA5E9",
      "bgColor": "#E0F2FE",
      "description": "Online payment transactions, settlements, fee invoices and e-Invoices.",
      "articles": [
        {
          "id": "payment-transactions-settlements",
          "title": "Payment: Online Transactions & Settlements",
          "description": "See every online payment (card, e-wallet) with its status, and the settlements and fee invoices paid out to your payout account, including e-Invoices.",
          "tags": [
            "payment",
            "transaction",
            "settlement",
            "payout",
            "fiuu",
            "rms",
            "invoice",
            "e-invoice",
            "online payment",
            "export"
          ],
          "icon": "💳",
          "intro": "**Transactions** are online payments made with cards or e-wallets. **Settlements** are the money paid out to your payout account.\n\n> To start taking online payments, see [Payment Integration (Online): Payout Account](https://feedme-wiki.mipos.me/?article=payout-account).",
          "sections": [
            {
              "style": "accordion",
              "title": "Transactions",
              "subtitle": "Payment → Transactions",
              "icon": "💳",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Find a payment",
                      "text": "In FeedMe Portal open the **Payment** app, then **Transactions**.\n1. **Search** a transaction, and choose the **status** (e.g. *Success*).\n2. Choose the **outlet** and **dates**.\n3. **Export** downloads the list.\n\n**Switch to old version** (top right) opens the older screen.",
                      "images": [
                        "img/portal-ops/py-01-transactions.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Settlements & Invoices",
              "subtitle": "Payment → Settlements",
              "icon": "🏦",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "See the payouts",
                      "text": "Open **Payment → Settlements**.\n1. Choose the **outlet** and **dates**.\n2. Choose the payment provider: **FeedMe** or **Fiuu (RMS)**.\n3. **Settlements** lists the payouts; **Invoices** lists the fee invoices (fees are invoiced on the 7th of each month, one invoice per payout account).\n4. **View Invoices** lets you request, view or download your official e-Invoices.\n\n**Export** downloads the list.",
                      "images": [
                        "img/portal-ops/py-02-settlements.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "pos-v8",
      "section": "pos",
      "name": "FeedMe POS V8",
      "icon": "🖥️",
      "color": "#7C3AED",
      "bgColor": "#F3EEFF",
      "description": "How to use FeedMe POS V8: open and close the counter, take orders and payment, discount, void, refund and reports.",
      "articles": [
        {
          "id": "pos-v8-counter",
          "title": "POS V8: Log In, Open & Close the Counter",
          "description": "Start of the day: log in with your passcode, open the counter and enter the opening cash. End of the day: close the counter, count the cash and print the report. Also clock in / out.",
          "tags": [
            "pos v8",
            "log in",
            "passcode",
            "pin",
            "open counter",
            "open register",
            "register closed",
            "opening cash",
            "float",
            "close counter",
            "closing cash",
            "counter report",
            "clock in",
            "clock out",
            "log out",
            "admin menu",
            "open drawer",
            "start of day",
            "end of day",
            "tutup kaunter"
          ],
          "icon": "🔓",
          "intro": "Open the counter at the **start of every day**, before you take any order. Close it at the **end of the day**, after the last bill is paid, to count the cash.\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu, tables and payment methods are your own.\n\n**Next:** [POS V8: Take an Order & Payment](https://feedme-wiki.mipos.me/?article=pos-v8-order-payment)",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Counter",
              "subtitle": "Start of the day",
              "icon": "🔓",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Log in with your passcode",
                      "text": "Key in your **4-digit staff passcode**.\n\n**Clock In/Out** under the keypad records your working hours. It does not open the counter.",
                      "images": [
                        "img/pos-v8/p8-01-login.webp"
                      ]
                    },
                    {
                      "title": "Register Closed: enter your passcode",
                      "text": "When the counter is closed, the POS shows **Register Closed**. Key in your **passcode** to open it.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-02-register-closed.webp"
                      ]
                    },
                    {
                      "title": "Enter the opening cash, then Open Counter",
                      "text": "Count the cash in the drawer (your float) and key it in. The pad fills from the right, so **2**, **00**, **00** gives **200.00**. Tap **Open Counter**.",
                      "images": [
                        "img/pos-v8/p8-03-opening-cash.webp"
                      ]
                    },
                    {
                      "title": "Start selling",
                      "text": "The counter is open:\n1. **Tables** on the left are for dine-in.\n2. **Counter · Pick Up · Delivery · Takeaway** (top right) are for orders without a table. **Open Orders** lists the orders that are not paid yet.\n3. **Add Counter Order** starts a counter order.\n4. Tap **your name** (bottom left) for the **Admin menu**.",
                      "images": [
                        "img/pos-v8/p8-04-main.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "The Admin Menu",
              "subtitle": "Tap your name at the bottom left",
              "icon": "🧭",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "What is in the Admin menu",
                      "text": "Tap **your name** at the bottom left:\n- **Restaurant**, **Calendar**, **Inventory**, **Report**, **Transactions**, **Settings**: go to that screen.\n- **Clock In** and **Log Out** (back to the passcode screen for the next staff).\n- **Open Drawer**, **Close Counter**, **Close App**.\n\nTap **✕** (bottom left) to close the menu.",
                      "images": [
                        "img/pos-v8/p8-05-admin.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Close the Counter",
              "subtitle": "End of the day",
              "icon": "🔒",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Admin menu → Close Counter",
                      "text": "Make sure every bill is paid. Tap **your name** at the bottom left, then **Close Counter**, and key in your **passcode**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-05-admin.webp",
                        "img/pos-v8/p8-06-close-passcode.webp"
                      ]
                    },
                    {
                      "title": "Count the cash, then Close Counter",
                      "text": "1. The left side shows a **preview of the counter report** (opening cash, cash sales, cash in / out and the **expected cash**).\n2. Count the cash in the drawer and key in the **Closing Cash Balance**, e.g. **2**, **2**, **0**, **00** gives **220.00**.\n3. Tap **Close Counter**.",
                      "images": [
                        "img/pos-v8/p8-07-closing-cash.webp"
                      ]
                    },
                    {
                      "title": "Print the report (or skip)",
                      "text": "Tick what to print: **Counter**, **Close up**, **Product Sales**, **Addon Sales**, **Drawer**, **Void**, **Timesheet**. Tap **Print**, or **Skip Printing**.\n\nThe POS goes back to **Register Closed**, ready for tomorrow.",
                      "images": [
                        "img/pos-v8/p8-08-print.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Clock In and Clock Out",
              "subtitle": "Working hours (timesheet)",
              "icon": "⏱️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Clock In/Out",
                      "text": "On the passcode screen, tap **Clock In/Out** (or **Clock In** in the Admin menu). **On Duty** and **Off Duty** show who is working. Key in **your passcode**.",
                      "images": [
                        "img/pos-v8/p8-09-clock.webp"
                      ]
                    },
                    {
                      "title": "Clock In",
                      "text": "Check your name and the time, then tap **Clock In**.",
                      "images": [
                        "img/pos-v8/p8-10-clock-in.webp"
                      ]
                    },
                    {
                      "title": "Clock Out",
                      "text": "At the end of your shift, key in your passcode again and tap **Clock Out**.",
                      "images": [
                        "img/pos-v8/p8-11-clock-out.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v8-order-payment",
          "title": "POS V8: Take an Order & Payment (Counter, Table, Takeaway, Delivery)",
          "description": "Take counter, dine-in table, takeaway and delivery orders on FeedMe POS V8, send them to the kitchen, and take payment by cash, card, e-wallet or split payment.",
          "tags": [
            "pos v8",
            "order",
            "counter order",
            "dine in",
            "table",
            "pax",
            "takeaway",
            "delivery",
            "fire order",
            "send to kitchen",
            "charge",
            "payment",
            "cash",
            "change",
            "card",
            "reconcile",
            "touch n go",
            "e-wallet",
            "split payment",
            "split bill",
            "receipt",
            "hot cold"
          ],
          "icon": "🍽️",
          "intro": "How to take an order and get paid. The steps are the same for every order type; only the way you start the order is different.\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu, tables and payment methods are your own.\n\n**Before this:** [POS V8: Log In, Open & Close the Counter](https://feedme-wiki.mipos.me/?article=pos-v8-counter)",
          "sections": [
            {
              "style": "accordion",
              "title": "Counter Order",
              "subtitle": "Customer orders and pays at the counter",
              "icon": "🧾",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add Counter Order",
                      "text": "On the **Restaurant** screen, tap **Add Counter Order** (bottom right).",
                      "images": [
                        "img/pos-v8/p8-04-main.webp"
                      ]
                    },
                    {
                      "title": "Add the dishes",
                      "text": "1. Pick a **category** on the left.\n2. **Tap a dish** to add it. Tap again for more, or use **−** / **+** in the order.\n3. **The order** on the right shows the dishes and the total.\n4. **Fire Order** sends it to the kitchen. **Charge** takes payment.",
                      "images": [
                        "img/pos-v8/p8-12-order.webp"
                      ]
                    },
                    {
                      "title": "Dishes with choices (Hot / Cold, add-ons)",
                      "text": "Some dishes open a box first:\n1. Choose the options, e.g. **Hot** or **Cold**, add-ons.\n2. **Note** (e.g. *less ice*), **Edit Price** and **Take Away** are at the bottom.\n3. Set the quantity and tap **Confirm**.",
                      "images": [
                        "img/pos-v8/p8-13-options.webp"
                      ]
                    },
                    {
                      "title": "Fire Order",
                      "text": "Tap **Fire Order** to send the order to the kitchen. The order waits under **Open Orders → Counter** until it is paid. Tap it to add more dishes or to pay.",
                      "images": [
                        "img/pos-v8/p8-14-sent.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Dine-in Table Order",
              "subtitle": "Tap a table",
              "icon": "🪑",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap the table and choose the guests",
                      "text": "Tap a free table (e.g. **T1**). Choose the **number of guests** (pax), then **Confirm**.",
                      "images": [
                        "img/pos-v8/p8-15-pax.webp"
                      ]
                    },
                    {
                      "title": "Add the dishes and Fire Order",
                      "text": "The order shows the table and guests at the top (e.g. **T1 · 2**). Add the dishes the same way, then tap **Fire Order**.",
                      "images": [
                        "img/pos-v8/p8-16-table-order.webp"
                      ]
                    },
                    {
                      "title": "The table shows Sent",
                      "text": "The table now shows **Sent**, the time and the total. Tap it again to add dishes or to **Charge** when the guests pay.",
                      "images": [
                        "img/pos-v8/p8-17-table-sent.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Takeaway and Delivery",
              "subtitle": "Takeaway and Delivery tabs",
              "icon": "🥡",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add Takeaway Order",
                      "text": "Under **Open Orders**, tap the **Takeaway** tab, then **Add Takeaway Order**. Add the dishes and pay the same way.\n\nFor delivery, tap the **Delivery** tab, then **Add Delivery**.",
                      "images": [
                        "img/pos-v8/p8-18-takeaway.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Take Payment",
              "subtitle": "Charge → Cash or Other",
              "icon": "💰",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap Charge",
                      "text": "In the order, tap **Charge**. The **Create Charge** screen shows the bill on the left and the amount to pay.\n1. **Cash**: tap the amount the customer gives (e.g. **25.00**), or **Custom** to key it in.\n2. **Other**: card and e-wallet methods.\n3. **Split Payment** (top right): pay in parts (see below).",
                      "images": [
                        "img/pos-v8/p8-19-charge.webp"
                      ]
                    },
                    {
                      "title": "Give the change",
                      "text": "The POS shows the **change to give** (e.g. *RM 2.70 changed*).\n- **Print Receipt** prints the bill.\n- **Done and Close** finishes the order and frees the table.",
                      "images": [
                        "img/pos-v8/p8-20-paid.webp"
                      ]
                    },
                    {
                      "title": "Card or e-wallet (Other)",
                      "text": "Tap **Other** and choose the method, e.g. **Card (Offline)** or **TOUCH N GO**. The list shows the payment methods set up for your shop.",
                      "images": [
                        "img/pos-v8/p8-21-other.webp"
                      ]
                    },
                    {
                      "title": "Card (Offline): key in the slip details",
                      "text": "For a card paid on the bank terminal, fill in the details from the card slip: **Card Type**, **Trace No**, the last 4 digits of the **Card No** and the **Approval Code**. Tap **Save reconcile info**.",
                      "images": [
                        "img/pos-v8/p8-22-reconcile.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Split Payment",
              "subtitle": "Pay one bill in parts",
              "icon": "➗",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose how to split",
                      "text": "On the **Create Charge** screen, tap **Split Payment**, then **Split by items** (each person pays for their dishes) or **Split by amount**.",
                      "images": [
                        "img/pos-v8/p8-23-split.webp"
                      ]
                    },
                    {
                      "title": "Split by amount",
                      "text": "1. Key in the amount of **Payment 1** (e.g. **20.00**) and tap **Enter**. The rest shows as **Balance due**.\n2. Pay **Payment 1** with **Cash** or **Other**.\n3. **Add Payment** adds another part.",
                      "images": [
                        "img/pos-v8/p8-24-split-amount.webp"
                      ]
                    },
                    {
                      "title": "Pay the rest",
                      "text": "Tap **Continue Payment**. The paid part shows **Paid**. Tap **Balance due** and pay it the same way. When everything is paid, tap **Done and Close**.",
                      "images": [
                        "img/pos-v8/p8-25-split-next.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v8-discount",
          "title": "POS V8: Give a Discount",
          "description": "Give an RM or % discount on the whole bill or on one item on FeedMe POS V8, then change or remove it.",
          "tags": [
            "pos v8",
            "discount",
            "bill discount",
            "item discount",
            "percent",
            "amount",
            "rm off",
            "select actions",
            "passcode",
            "diskaun"
          ],
          "icon": "🏷️",
          "intro": "Give a discount on the **whole bill**, or on **one item**. Discounts need a **staff passcode**.\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu, tables and payment methods are your own.",
          "sections": [
            {
              "style": "accordion",
              "title": "Discount on the Whole Bill",
              "subtitle": "Select actions → Discount",
              "icon": "🏷️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Select actions → Discount",
                      "text": "In the order, **do not tick any item**. Tap the **⊞** button (left of **Charge**) to open **Select actions**, then tap **Discount**.",
                      "images": [
                        "img/pos-v8/p8-26-actions.webp"
                      ]
                    },
                    {
                      "title": "Choose RM or %, and how much",
                      "text": "1. **Amount** (RM off) or **Percent** (% off).\n2. Key in the value, or tap **5**, **10**, **20**, **50**. *Max* shows the highest you can give.\n3. **Enter reference** (optional), e.g. a voucher number.\n4. Tap **Add Discount**.",
                      "images": [
                        "img/pos-v8/p8-27-discount.webp"
                      ]
                    },
                    {
                      "title": "Enter the passcode",
                      "text": "Key in your **passcode**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-28-passcode.webp"
                      ]
                    },
                    {
                      "title": "Check the new total",
                      "text": "The bill shows **Discount** and the new **Order Total**. Tap **Edit** next to the discount to change or remove it.",
                      "images": [
                        "img/pos-v8/p8-29-discounted.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Discount on One Item",
              "subtitle": "Tick the item first",
              "icon": "🍜",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the item → Discount",
                      "text": "Tick the **box** in front of the item, tap **⊞**, then **Discount**. Set the RM or % the same way, tap **Add Discount** and enter the passcode.",
                      "images": [
                        "img/pos-v8/p8-30-item-discount.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v8-void",
          "title": "POS V8: Void an Item or a Whole Bill",
          "description": "Remove a dish that is not sent yet, void a dish already sent to the kitchen with a reason, or void a whole bill on FeedMe POS V8.",
          "tags": [
            "pos v8",
            "void",
            "void item",
            "void bill",
            "cancel order",
            "remove item",
            "reason",
            "return to stock",
            "passcode",
            "batal"
          ],
          "icon": "🗑️",
          "intro": "**Void** takes items off an order before it is paid. To give money back after payment, use **Refund** instead: see [POS V8: Transactions](https://feedme-wiki.mipos.me/?article=pos-v8-transaction).\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu, tables and payment methods are your own.",
          "sections": [
            {
              "style": "accordion",
              "title": "Item Not Sent Yet",
              "subtitle": "Before Fire Order",
              "icon": "✂️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the item → Void",
                      "text": "Tick the **box** in front of the item, tap **⊞**, then **Void**.",
                      "images": [
                        "img/pos-v8/p8-31-void-new.webp"
                      ]
                    },
                    {
                      "title": "The item is removed",
                      "text": "An item that was **not sent to the kitchen** is removed straight away (*Voided 1 items*). No reason or passcode is needed.",
                      "images": [
                        "img/pos-v8/p8-32-voided.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Item Already Sent to the Kitchen",
              "subtitle": "After Fire Order",
              "icon": "🍳",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the item → Void",
                      "text": "Tick the item that was sent, tap **⊞**, then **Void**.",
                      "images": [
                        "img/pos-v8/p8-33-void-sent.webp"
                      ]
                    },
                    {
                      "title": "Quantity, stock and reason",
                      "text": "1. **Select void quantities**: how many to void.\n2. **Return to Stock**: how many go back to stock (e.g. not cooked yet).\n3. **Reason to Void**, e.g. *Customer changed order*.\n4. Tap **Confirm** and key in the **passcode**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-34-void-reason.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Void the Whole Bill",
              "subtitle": "No item ticked",
              "icon": "🧾",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Select actions → Void",
                      "text": "Open the order and **do not tick any item**. Tap **⊞**, then **Void**.",
                      "images": [
                        "img/pos-v8/p8-35-void-bill.webp"
                      ]
                    },
                    {
                      "title": "Reason, then Confirm",
                      "text": "Every item in the bill is listed. Check the quantities, type the **Reason to Void** (e.g. *Customer cancelled*), tap **Confirm** and key in the **passcode**. The order is removed from **Open Orders**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-36-void-bill-reason.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v8-transaction",
          "title": "POS V8: Transactions (Refund, Reprint, Payment Method, Resend) & Reports",
          "description": "Find a paid bill on FeedMe POS V8 to reprint it, change its payment method, refund it or resend items to the kitchen, and check the sales reports.",
          "tags": [
            "pos v8",
            "transactions",
            "refund",
            "reprint",
            "reprint bill",
            "receipt",
            "change payment method",
            "wrong payment",
            "resend",
            "resend items",
            "kitchen",
            "report",
            "sales report",
            "close up",
            "refund pulang duit"
          ],
          "icon": "↩️",
          "intro": "Paid bills are in **Transactions**. Open one to reprint it, change how it was paid, refund it or resend items to the kitchen.\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu, tables and payment methods are your own.",
          "sections": [
            {
              "style": "accordion",
              "title": "Find a Bill",
              "subtitle": "Admin menu → Transactions",
              "icon": "🔎",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Transactions",
                      "text": "Tap **your name** (bottom left) → **Transactions**, or the **receipt** icon in the bottom bar.\n1. **Today's sales**, newest first, with the order type and total.\n2. **All · Voided · Refunded** filter the list.\n3. **Date** picks another day. **Search** finds a bill.",
                      "images": [
                        "img/pos-v8/p8-37-transactions.webp"
                      ]
                    },
                    {
                      "title": "Open the bill",
                      "text": "Tap a bill to see its **items** (voided items are crossed out), totals and **how it was paid**.\n\n**Reprint Bill** prints the receipt again.",
                      "images": [
                        "img/pos-v8/p8-38-detail.webp"
                      ]
                    },
                    {
                      "title": "More actions (⋮)",
                      "text": "Tap **⋮** next to **Reprint Bill** for **Refund**, **Resend Items** and **Change Payment Method**.",
                      "images": [
                        "img/pos-v8/p8-39-menu.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change Payment Method",
              "subtitle": "The bill was paid another way",
              "icon": "💳",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Pick the right method",
                      "text": "Tap **⋮ → Change Payment Method** and key in the **passcode**. **Current** shows how it was paid. Choose the **new method** (e.g. CASH → TOUCH N GO) and tap **Change Payment Method**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-40-change-pay.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Refund",
              "subtitle": "Give money back after payment",
              "icon": "↩️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick what to refund",
                      "text": "Tap **⋮ → Refund**. Tick the item(s) to refund (or the top box for all), then tap **Proceed to Confirmation**.",
                      "images": [
                        "img/pos-v8/p8-41-refund-items.webp"
                      ]
                    },
                    {
                      "title": "Method, amount and remark",
                      "text": "1. **Refund Method**: how you give the money back, e.g. **Cash** or **Card (Offline)**.\n2. **Refund Amount**: up to the value of the ticked items.\n3. **Remark** (required), e.g. *Customer returned the food*.\n4. **Return Stock**: how many go back to stock.\n5. Tap **Proceed to Authorize** and key in the **passcode**.",
                      "note": "> This asks for a **staff passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v8/p8-42-refund-form.webp"
                      ]
                    },
                    {
                      "title": "Done",
                      "text": "The bill shows **Refunded**, and a new **refund record** is added at the top of the list.",
                      "images": [
                        "img/pos-v8/p8-43-refunded.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Resend Items to the Kitchen",
              "subtitle": "The kitchen did not get the order slip",
              "icon": "🖨️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the items → Resend Items",
                      "text": "Tap **⋮ → Resend Items**, tick the item(s) and tap **Resend Items**.",
                      "images": [
                        "img/pos-v8/p8-44-resend.webp"
                      ]
                    },
                    {
                      "title": "Manager passcode",
                      "text": "Key in a **manager passcode**. The kitchen slip prints again.",
                      "images": [
                        "img/pos-v8/p8-45-resend-passcode.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Reports",
              "subtitle": "Admin menu → Report",
              "icon": "📊",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Check the sales reports",
                      "text": "Tap **your name** → **Report**.\n1. **Sales** reports: **Overview**, **Close up**, **Daily sales**, **Hourly sales**, **Product Sales**, **Discount**, **Addon** …; **Operations**: **Drawer**, **Counter**, **Timesheet**, **Void**, **Refund**.\n2. **Print** prints the report.\n3. **Date range** picks the days.",
                      "images": [
                        "img/pos-v8/p8-46-report.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "pos-setup",
      "section": "pos",
      "name": "FeedMe POS V7",
      "icon": "📱",
      "color": "#4A6CF7",
      "bgColor": "#EEF2FF",
      "description": "How to use FeedMe POS V7, plus binding a device and Hub setup.",
      "articles": [
        {
          "id": "pos-v7-counter",
          "title": "POS V7: Log In, Open & Close the Counter",
          "description": "Start of the day: log in, open the counter and enter the cash float. End of the day: close the counter, count the cash and print the closing report. Also clock in / out.",
          "tags": [
            "pos v7",
            "open counter",
            "close counter",
            "log in",
            "pin",
            "passcode",
            "float",
            "opening cash",
            "cash drawer",
            "start of day",
            "end of day",
            "closing",
            "cash count",
            "short over",
            "closing report",
            "clock in",
            "logout",
            "tutup kaunter",
            "clock out",
            "timesheet",
            "working hours",
            "on duty"
          ],
          "icon": "🔓",
          "intro": "Open the counter at the **start of every day**, before you take any order. Close it at the **end of the day**, after the last bill is paid, to count the cash.\n\n> The pictures come from FeedMe's demo shop on the Windows app. Your menu and tables are your own, and the Android and iPad apps look almost the same.\n\n**Next:** [POS V7: Take an Order & Payment](https://feedme-wiki.mipos.me/?article=pos-v7-order-payment)",
          "sections": [
            {
              "style": "accordion",
              "title": "Open the Counter",
              "subtitle": "Start of the day",
              "icon": "🔓",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Log in with your PIN",
                      "text": "Key in your **4-digit staff PIN**.\n\n**Clock in/out** under the keypad records your working hours (timesheet). It does not open the counter.",
                      "images": [
                        "img/pos-v7/pv-01-login.webp"
                      ]
                    },
                    {
                      "title": "Tap Open counter",
                      "text": "When the counter is closed, the POS shows *Open counter to start order*. Tap **Open counter**.",
                      "images": [
                        "img/pos-v7/pv-02-open-counter.webp"
                      ]
                    },
                    {
                      "title": "Enter your passcode",
                      "text": "Enter your **passcode**.\n\n> This asks for a **passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v7/pv-03-passcode.webp"
                      ]
                    },
                    {
                      "title": "Tap the amount",
                      "text": "Count the cash in the drawer (your float), then tap the **RM0.00** box.",
                      "images": [
                        "img/pos-v7/pv-04-float.webp"
                      ]
                    },
                    {
                      "title": "Key in the amount and Save",
                      "text": "Key in the amount. The pad fills from the right, so **2**, **00**, **00** gives **200.00**. Tap **Save**.",
                      "images": [
                        "img/pos-v7/pv-05-amount.webp"
                      ]
                    },
                    {
                      "title": "Open the counter",
                      "text": "Tap **Open counter**. If a cash drawer is connected, it opens so you can put the float in.",
                      "images": [
                        "img/pos-v7/pv-06-confirm.webp"
                      ]
                    },
                    {
                      "title": "Start selling",
                      "text": "The counter is open:\n- **Tables** on the left are for dine-in.\n- **Counter · Takeaway · Delivery** under *Other bills* (top right) are for orders without a table.",
                      "images": [
                        "img/pos-v7/pv-07-main.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Close the Counter",
              "subtitle": "End of the day",
              "icon": "🔒",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap the Robot, then Close counter",
                      "text": "Tap the **FeedMe Robot** at the bottom right, then **Close counter**, and enter a **passcode**.\n\nThe same menu has **Clock in/out**, **Logout** (back to the PIN screen for the next staff), **Open drawer** and **Close POS**.",
                      "images": [
                        "img/pos-v7/pv-28-robot.webp"
                      ]
                    },
                    {
                      "title": "Enter the cash you counted",
                      "text": "The POS shows the counter summary. **Expected Cash In Drawer** = opening cash + cash sales − cash refunds.\n1. Count the cash in the drawer.\n2. Tap the **RM0.00** box, key in the amount and tap **Save**.\n3. Tap **Close counter**.",
                      "images": [
                        "img/pos-v7/pv-29-close-counter.webp"
                      ]
                    },
                    {
                      "title": "Print the closing report",
                      "text": "Tick the reports you want (Counter, Close up, Product sales, Void and more) and tap **Print**.\n\n**Short/Over** is the difference between the cash you counted and the expected cash: **0.00** means it matches, a minus means cash is short.\n\nAfter closing, the POS shows *Open counter to start order* again.",
                      "images": [
                        "img/pos-v7/pv-30-statement.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Clock In and Clock Out",
              "subtitle": "Working hours (timesheet)",
              "icon": "⏱️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap Clock in/out",
                      "text": "On the PIN screen, tap **Clock in/out** under the keypad (or **Clock in/out** in the FeedMe Robot menu).",
                      "images": [
                        "img/pos-v7/pv-40-clock-link.webp"
                      ]
                    },
                    {
                      "title": "Key in your PIN",
                      "text": "**On duty** and **Off duty** show who is working. Key in **your 4-digit PIN**.",
                      "images": [
                        "img/pos-v7/pv-41-clock-dialog.webp"
                      ]
                    },
                    {
                      "title": "Clock in",
                      "text": "The POS asks *… will be clock in*. Tap **Clock in**.",
                      "images": [
                        "img/pos-v7/pv-42-clock-in.webp"
                      ]
                    },
                    {
                      "title": "You are on duty",
                      "text": "Your name moves to **On duty** with your working time. Close the box to go back to the PIN screen.",
                      "images": [
                        "img/pos-v7/pv-43-on-duty.webp"
                      ]
                    },
                    {
                      "title": "Clock out",
                      "text": "At the end of your shift, tap **Clock in/out** again, key in your PIN and tap **Clock out**.",
                      "images": [
                        "img/pos-v7/pv-44-clock-out.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v7-order-payment",
          "title": "POS V7: Take an Order & Payment (Dine-in, Takeaway, Counter, Delivery)",
          "description": "Dine-in orders by table, takeaway, counter and delivery orders, sending to the kitchen, and taking payment with change and receipt.",
          "tags": [
            "pos v7",
            "dine in",
            "table",
            "pax",
            "guests",
            "take order",
            "add item",
            "remark",
            "hot cold",
            "send to kitchen",
            "takeaway",
            "take away",
            "counter order",
            "delivery",
            "other bills",
            "bungkus",
            "payment",
            "pay",
            "cash",
            "change",
            "receipt",
            "print receipt",
            "split payment",
            "card",
            "duitnow",
            "e-wallet",
            "checkout"
          ],
          "icon": "🍽️",
          "intro": "The counter must be open first: [POS V7: Log In, Open & Close the Counter](https://feedme-wiki.mipos.me/?article=pos-v7-counter).\n\n> Delivery companies such as Grab Food appear under **Delivery** only after you turn them on in FeedMe Portal: [Manual Delivery Orders at the POS](https://feedme-wiki.mipos.me/?article=delivery-manual-order).",
          "sections": [
            {
              "style": "accordion",
              "title": "Dine-in Order",
              "subtitle": "Table, guests, dishes, send to the kitchen",
              "icon": "🍽️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose the table and guests",
                      "text": "Tap a free (grey) table. Choose the **number of guests** (pax) and tap **Confirm**.",
                      "images": [
                        "img/pos-v7/pv-08-pax.webp"
                      ]
                    },
                    {
                      "title": "Add the dishes",
                      "text": "1. Pick a **category** on the left.\n2. Tap a **dish** to add it to the order.\n3. The order shows on the right. Items in **red** are not sent to the kitchen yet.\n\nTo change an item that is not sent yet (price, quantity, remark), tap it in the order.",
                      "images": [
                        "img/pos-v7/pv-09-order.webp"
                      ]
                    },
                    {
                      "title": "Dishes with choices",
                      "text": "Some dishes ask you to choose, e.g. **Hot** or **Cold**.\n1. Pick the option.\n2. Set the **quantity**.\n3. Add a **remark** for the kitchen if needed, e.g. *less ice*.\n4. Tap **Confirm**.",
                      "images": [
                        "img/pos-v7/pv-10-options.webp"
                      ]
                    },
                    {
                      "title": "Send to the kitchen",
                      "text": "Tap **Send**. The items go to the kitchen and the POS goes back to the tables. The table now shows the **total** and **how long** the guests have been seated.\n\nTo add more dishes later, tap the table again, add them and tap **Send** again.",
                      "images": [
                        "img/pos-v7/pv-11-table-busy.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Takeaway, Counter & Delivery Orders",
              "subtitle": "Orders without a table",
              "icon": "🥡",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap + on Counter, Takeaway or Delivery",
                      "text": "On the table screen, under **Other bills** (top right), tap the **+** on **Counter**, **Takeaway** or **Delivery** (for Delivery, choose the delivery company).",
                      "images": [
                        "img/pos-v7/pv-07-main.webp"
                      ]
                    },
                    {
                      "title": "Add the dishes",
                      "text": "The POS gives the bill a number, e.g. *C01*. Add dishes the same way as a dine-in order. Takeaway items are marked **Takeaway**.",
                      "images": [
                        "img/pos-v7/pv-14-takeaway.webp"
                      ]
                    },
                    {
                      "title": "Send and find the bill again",
                      "text": "Tap **Send**. The bill stays under **Other bills** until it is paid. Tap it to open it again.",
                      "images": [
                        "img/pos-v7/pv-15-open-bills.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Take Payment",
              "subtitle": "Cash, other payment types, change and receipt",
              "icon": "💵",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose how the customer pays",
                      "text": "Open the table or bill and tap **Payment** (bottom right, it shows the total).\n- **Cash:** tap the amount the customer gave you (the POS suggests the exact amount and common notes) or **Custom** to key in another amount.\n- **Other:** card, DuitNow QR, e-wallets and the other payment types set up for your shop.\n- **Split payment** (top right): pay one bill with more than one payment type.\n- **Cancel payment** goes back to the order without paying.",
                      "images": [
                        "img/pos-v7/pv-12-payment.webp"
                      ]
                    },
                    {
                      "title": "Give the change and print the receipt",
                      "text": "The POS shows the **change** to give back, here **RM3.45** out of RM50.00.\n- **Print receipt** if the customer wants one.\n- **New order** goes back to the tables.\n\n> Took the wrong payment type? Fix it in [POS V7: Transaction (Refund, Reprint, Payment Method, Resend)](https://feedme-wiki.mipos.me/?article=pos-v7-transaction).",
                      "images": [
                        "img/pos-v7/pv-13-paid.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v7-discount",
          "title": "POS V7: Give a Discount",
          "description": "Give an amount (RM) or percent (%) discount on the whole bill or on one item, with a reason and passcode.",
          "tags": [
            "pos v7",
            "discount",
            "bill discount",
            "item discount",
            "percent",
            "potongan",
            "remove discount"
          ],
          "icon": "🏷️",
          "intro": "Give a discount **before payment**, on the whole bill or on one item.\n\n**Next:** [POS V7: Take an Order & Payment](https://feedme-wiki.mipos.me/?article=pos-v7-order-payment) (Take Payment)",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open the Actions & Tap Discount",
              "subtitle": "The square button left of Payment",
              "icon": "🏷️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the actions",
                      "text": "Open the bill and tap the **actions button** (the square icon left of **Payment**). Tap **Discount**.\n\n> **One item only:** first tap the round number on the left of the item to tick it, then tap **Discount**.",
                      "images": [
                        "img/pos-v7/pv-16-bill-actions.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Set the Discount",
              "subtitle": "Amount or percent, reason",
              "icon": "✏️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Set it",
                      "text": "1. Choose **Amount** (RM off) or **Percent** (% off).\n2. Key in the number, or tap a quick button (5, 10, 20, 50).\n3. Type the **reason**.\n4. Tap **Apply discount** and enter a **passcode**.\n\n> This asks for a **passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v7/pv-17-discount.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Check the Bill",
              "subtitle": "Bill discount line",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Check",
                      "text": "The bill shows a **Bill discount** line and the new total.\n\n> To take the discount off, open the actions again: **Discount** has become **Remove**.",
                      "images": [
                        "img/pos-v7/pv-18-discount-done.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v7-void",
          "title": "POS V7: Void an Item or a Whole Bill",
          "description": "Before payment: cancel one dish or the whole order, choose the quantity, return stock and give a reason. Paid bills are refunded instead.",
          "tags": [
            "pos v7",
            "void",
            "void item",
            "void bill",
            "cancel item",
            "cancel bill",
            "cancel order",
            "remove item",
            "return stock",
            "batal"
          ],
          "icon": "🗑️",
          "intro": "Void works **before payment** only.\n\n! A **paid** bill cannot be voided. Refund it instead: [POS V7: Transaction (Refund, Reprint, Payment Method, Resend)](https://feedme-wiki.mipos.me/?article=pos-v7-transaction).",
          "sections": [
            {
              "style": "accordion",
              "title": "Void One Item",
              "subtitle": "The customer cancels one dish",
              "icon": "➖",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tick the item and tap Void",
                      "text": "Open the bill. Tap the **round number** on the left of the item: it gets a blue tick and the item actions open. Tap **Void** and enter a **passcode**.\n\n> This asks for a **passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v7/pv-19-item-actions.webp"
                      ]
                    },
                    {
                      "title": "Confirm the void",
                      "text": "1. **Quantity to Void:** how many to cancel.\n2. **Return Stock to Inventory:** how many go back to stock. Set **0** if the dish was already made.\n3. Type the **reason**.\n4. Tap **Void**. The item disappears and the total is updated.",
                      "images": [
                        "img/pos-v7/pv-20-void-item.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Void the Whole Bill",
              "subtitle": "Cancel the entire order",
              "icon": "🗑️",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open the actions with nothing ticked",
                      "text": "Open the bill. Make sure **no item is ticked**, tap the **actions button** (left of Payment), then **Void**, and enter a **passcode**.",
                      "images": [
                        "img/pos-v7/pv-21-void-bill-actions.webp"
                      ]
                    },
                    {
                      "title": "Confirm the void",
                      "text": "Set **Return Stock to Inventory** for each item, type the **reason** and tap **Void**. The bill closes and the table is free again. It stays in **Transaction**, marked as void (red ✕).",
                      "images": [
                        "img/pos-v7/pv-22-void-bill.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-v7-transaction",
          "title": "POS V7: Transaction (Refund, Reprint, Payment Method, Resend)",
          "description": "For paid bills, in Transaction: refund items, reprint the receipt or checklist, change the payment method, and resend the order to the kitchen.",
          "tags": [
            "pos v7",
            "transaction",
            "refund",
            "paid bill",
            "money back",
            "reprint",
            "receipt",
            "print bill",
            "checklist",
            "change payment method",
            "wrong payment",
            "resend",
            "resend item",
            "send kitchen",
            "pulangan",
            "resit"
          ],
          "icon": "↩️",
          "intro": "Bills that are **already paid** are in **Transaction**. From there you can refund, reprint the receipt, fix the payment type or send the order to the kitchen again.\n\n> Before payment, cancel dishes with [POS V7: Void an Item or a Whole Bill](https://feedme-wiki.mipos.me/?article=pos-v7-void) instead.",
          "sections": [
            {
              "style": "accordion",
              "title": "Open Transaction & Find the Bill",
              "subtitle": "Menu button, bottom left",
              "icon": "📋",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Transaction",
                      "text": "Tap the **menu** button (bottom left) and choose **Transaction**.",
                      "images": [
                        "img/pos-v7/pv-23-menu.webp"
                      ]
                    },
                    {
                      "title": "Find the bill",
                      "text": "Today's bills are on the left. Use the search box or the date range for older bills. Tap the bill. The buttons at the top right:\n- **Refund**: give money back.\n- **Reprint bill**: print the receipt again.\n- **Resend item**: send the order to the kitchen again.\n- **⋯**: *Reprint checklist* and *Change payment method*.",
                      "images": [
                        "img/pos-v7/pv-24-transaction.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Refund a Paid Bill",
              "subtitle": "Items, refund method, reason, stock",
              "icon": "↩️",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose what to refund",
                      "text": "Tap **Refund** and enter a **passcode**. Tick the items to refund (or **Select all**) and set the quantity. Check the **Nett total**, then tap **Refund**.\n\n> This asks for a **passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v7/pv-25-refund-items.webp"
                      ]
                    },
                    {
                      "title": "Confirm the refund",
                      "text": "1. **Refund by:** how you give the money back, e.g. Cash.\n2. Type the **reason**.\n3. **Return stock:** how many go back to stock.\n4. Tap **Refund**.",
                      "images": [
                        "img/pos-v7/pv-26-refund-confirm.webp"
                      ]
                    },
                    {
                      "title": "Done",
                      "text": "The refund is saved as a new bill (orange icon) and the item shows **Refunded** on the original bill. Cash refunds are taken off the expected cash when you close the counter.",
                      "images": [
                        "img/pos-v7/pv-27-refunded.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Reprint the Receipt or Checklist",
              "subtitle": "Reprint bill / ⋯ → Reprint checklist",
              "icon": "🖨️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Reprint",
                      "text": "Open the bill and tap **Reprint bill** to print the receipt again. To print the kitchen checklist again, tap **⋯ → Reprint checklist**.",
                      "images": [
                        "img/pos-v7/pv-31-tx-more.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Change the Payment Method",
              "subtitle": "When the wrong payment type was chosen",
              "icon": "💳",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Change payment method",
                      "text": "Open the bill, tap **⋯** (top right), then **Change payment method**, and enter a **passcode**.\n\n> This asks for a **passcode**. If your account is not allowed to do it, ask a manager to enter theirs.",
                      "images": [
                        "img/pos-v7/pv-31-tx-more.webp"
                      ]
                    },
                    {
                      "title": "Choose the right payment type",
                      "text": "Choose the correct payment type in the list (e.g. card instead of Cash) and tap **Confirm**.",
                      "images": [
                        "img/pos-v7/pv-34-change-pay.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Resend the Order to the Kitchen",
              "subtitle": "When the kitchen did not get the order",
              "icon": "📨",
              "tone": "red",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Tap Resend item",
                      "text": "Open the bill and tap **Resend item**.",
                      "images": [
                        "img/pos-v7/pv-33-resend-button.webp"
                      ]
                    },
                    {
                      "title": "Choose the items and Confirm",
                      "text": "Tick the items to send again (or **Select all**) and tap **Confirm**. They print at the kitchen again.",
                      "images": [
                        "img/pos-v7/pv-32-resend.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-bind-device",
          "title": "Bind a Device to FeedMe POS V7",
          "description": "Install FeedMe POS V7, get a one-time password (OTP) in FeedMe Portal and bind the device as the main POS. Also: how to log out by clearing the app's storage on Android.",
          "tags": [
            "bind device",
            "pos v7",
            "install pos",
            "otp",
            "unbind device",
            "rebind",
            "change pos",
            "main pos",
            "main server",
            "device",
            "log out",
            "clear storage",
            "me store"
          ],
          "icon": "🔗",
          "intro": "**What it is:** a new POS device must be **bound** to your outlet before you can use it. In FeedMe Portal you click **Bind device**, which gives you a one-time password (**OTP**). Then you enter the OTP in the POS app.\n\n**How it works:**\n1. Install **FeedMe POS V7**.\n2. In FeedMe Portal, click **Bind device** to get the OTP. If the POS is already bound, click **Unbind device** first.\n3. In the POS app, choose **Main**, enter the OTP and finish the setup.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Install FeedMe POS V7",
              "subtitle": "From the FeedMe app store",
              "icon": "⬇️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Download POS V7",
                      "text": "Open the FeedMe app store: [me-store.feedme.cc](https://me-store.feedme.cc/).\n1. Find **POS V7**.\n2. Download it for your device: **Android**, **Windows** or the **App Store**.\n\nUse **POS V7**, not *POS v8 (Preview)*, unless MIPOS tells you otherwise.",
                      "images": [
                        "img/pos-setup/bd-01-mestore-pos.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Get the OTP in FeedMe Portal",
              "subtitle": "Settings → Device → Bind device",
              "icon": "🔑",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Settings in FeedMe Portal",
                      "text": "Log in to **FeedMe Portal**.\n1. Click the **apps menu** at the top left.\n2. Click **Settings** at the bottom.",
                      "images": [
                        "img/pos-setup/st-01-apps-settings.webp"
                      ]
                    },
                    {
                      "title": "Open \"Device\" and find your POS",
                      "text": "Click **Device Management**, then **Device**. Find your POS in the list: its Device type is **Main**.\n\n**Already bound** (the row shows **Unbind device**, e.g. when you change or reset the POS): click **Unbind device** first. The button then shows **Bind device**.\n\n> Your POS is already in the list, so you don't need **Add device**.",
                      "images": [
                        "img/pos-setup/bd-09-unbind.webp"
                      ]
                    },
                    {
                      "title": "Click \"Bind device\"",
                      "text": "Click **Bind device** on your POS row. **New customers** start here.",
                      "images": [
                        "img/pos-setup/bd-10-bind.webp"
                      ]
                    },
                    {
                      "title": "Copy the OTP",
                      "text": "The **OTP** appears. It **expires in 7 days**. Click **Regenerate** if you need a new one.",
                      "images": [
                        "img/pos-setup/bd-05-otp.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Bind the POS",
              "subtitle": "In the FeedMe POS app",
              "icon": "🖥️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Choose \"Main\"",
                      "text": "Open **FeedMe POS** on the device. On **Setup your POS system**, choose **Main**.",
                      "images": [
                        "img/pos-setup/bd-06-pos-main.webp"
                      ]
                    },
                    {
                      "title": "Enter the OTP",
                      "text": "1. Enter the **OTP** from FeedMe Portal.\n2. Tap **Confirm**.",
                      "images": [
                        "img/pos-setup/bd-07-pos-otp.webp"
                      ]
                    },
                    {
                      "title": "Set up the database",
                      "text": "On **main POS**:\n1. Choose **Main Server**.\n2. **Port**: **http**.\n3. **Sync days**: **3**.\n4. Tap **Next**.",
                      "images": [
                        "img/pos-setup/bd-08-pos-mainserver.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Clear the FeedMe app's storage (Android)",
              "subtitle": "Clear the app's storage",
              "icon": "🧹",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Clear the FeedMe POS storage",
                      "text": "To log the POS out of the current account:\n1. Open the device's **Settings → Apps → FeedMe POS** (App info).\n2. Tap **Storage & cache**.\n3. Tap **Clear storage**.\n\n! This removes everything saved in the app on this device. Make sure all orders have synced before you do it."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "pos-hub-setup",
          "title": "Hub Setup on Windows (CouchDB & FeedMe Hub)",
          "description": "Set up a Windows PC as the FeedMe Hub: open ports 5984, 6984 and 7984 in Windows Defender Firewall, download CouchDB and install the FeedMe Hub.",
          "tags": [
            "hub",
            "hub installer",
            "couchdb",
            "windows",
            "firewall",
            "port 5984",
            "port 6984",
            "port 7984",
            "server",
            "main server"
          ],
          "icon": "🗄️",
          "intro": "**What it is:** the **Hub** is a Windows PC at your outlet that holds the POS database (**CouchDB**). Your POS devices connect to it over the shop network.\n\n**How it works:**\n1. Open ports **5984, 6984 and 7984** in Windows Defender Firewall.\n2. Download **CouchDB** for Windows.\n3. Install the **FeedMe Hub**. It installs CouchDB for you.",
          "sections": [
            {
              "style": "accordion",
              "title": "Step 1: Open the Firewall Ports",
              "subtitle": "Windows Defender Firewall → Inbound Rules → New Rule",
              "icon": "🧱",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Windows Defender Firewall",
                      "text": "Search the Start menu for **Windows Defender Firewall** and open it. Click **Advanced settings** on the left.",
                      "images": [
                        "img/pos-setup/hb-01-firewall.webp"
                      ]
                    },
                    {
                      "title": "Inbound Rules → New Rule",
                      "text": "1. Click **Inbound Rules** on the left.\n2. Click **New Rule...** on the right.",
                      "images": [
                        "img/pos-setup/hb-02-inbound.webp"
                      ]
                    },
                    {
                      "title": "Rule Type: Port",
                      "text": "1. Choose **Port**.\n2. Click **Next**.",
                      "images": [
                        "img/pos-setup/hb-03-rule-type.webp"
                      ]
                    },
                    {
                      "title": "Protocol and Ports",
                      "text": "1. Choose **TCP**.\n2. Choose **Specific local ports** and enter **5984,6984,7984**.\n3. Click **Next**.",
                      "images": [
                        "img/pos-setup/hb-04-ports.webp"
                      ]
                    },
                    {
                      "title": "Action: Allow the connection",
                      "text": "1. Choose **Allow the connection**.\n2. Click **Next**.",
                      "images": [
                        "img/pos-setup/hb-05-action.webp"
                      ]
                    },
                    {
                      "title": "Profile: all three",
                      "text": "1. Tick **Domain**, **Private** and **Public**.\n2. Click **Next**.",
                      "images": [
                        "img/pos-setup/hb-06-profile.webp"
                      ]
                    },
                    {
                      "title": "Name the rule and finish",
                      "text": "1. **Name**: **5984,6984,7984**.\n2. Click **Finish**. The rule now shows in **Inbound Rules**.",
                      "images": [
                        "img/pos-setup/hb-07-name.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Download CouchDB",
              "subtitle": "couchdb.apache.org → Windows (x64)",
              "icon": "💾",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Download CouchDB for Windows",
                      "text": "Go to [couchdb.apache.org](https://couchdb.apache.org/), scroll down to **Download** and click **Windows (x64)**. Keep the file (e.g. *apache-couchdb-3.5.x.msi*) in **Downloads**. The Hub installs it for you in Step 3.",
                      "images": [
                        "img/pos-setup/hb-09-couchdb.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Install the FeedMe Hub",
              "subtitle": "Hub Installer from the FeedMe app store",
              "icon": "🖥️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Download the Hub Installer",
                      "text": "On [me-store.feedme.cc](https://me-store.feedme.cc/), find **Hub Installer**, click **Download for Windows**, then install and open it.",
                      "images": [
                        "img/pos-setup/hb-08-mestore-hub.webp"
                      ]
                    },
                    {
                      "title": "Pick the CouchDB installer",
                      "text": "1. Click **Pick CouchDB installer** and choose the CouchDB file from Step 2.\n2. Click **Continue**.",
                      "images": [
                        "img/pos-setup/hb-10-pick-installer.webp"
                      ]
                    },
                    {
                      "title": "Configure the database",
                      "text": "The Hub fills in the database settings. Scroll down and click **Continue**. The Hub installs CouchDB and **restarts by itself**.",
                      "note": "These settings include the database **admin password**. Keep it private and don't share photos of this screen.",
                      "images": [
                        "img/pos-setup/hb-11-configure.webp"
                      ]
                    },
                    {
                      "title": "Done: the Hub dashboard",
                      "text": "When the installation is finished, the Hub opens its **Dashboard** with the database settings. The Hub is ready: tell MIPOS so we can connect your POS devices to it.",
                      "images": [
                        "img/pos-setup/hb-12-dashboard.webp"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "integration-setup",
      "section": "integration",
      "name": "Integration Setup",
      "icon": "🔌",
      "color": "#10B981",
      "bgColor": "#ECFDF5",
      "description": "Payment integration (offline FassPay and online Payout Account), delivery platform integration (GrabFood, foodpanda, ShopeeFood) and e-invoice setup guides.",
      "articles": [
        {
          "id": "payment-integration",
          "title": "Payment Integration (Offline): DuitNow QR & Card at the Counter (FassPay)",
          "description": "Take DuitNow QR and card payments at the counter through FassPay: in-store rates, the documents for each business type, applying in FeedMe Portal, the Payment Integration Request Form and processing time.",
          "tags": [
            "fasspay",
            "payment integration",
            "softspace",
            "duitnow",
            "qr payment",
            "card payment",
            "softpos",
            "nfc",
            "payment rates",
            "fees",
            "e-payment",
            "integration",
            "offline payment",
            "payment integration request form",
            "lark form"
          ],
          "icon": "💳",
          "intro": "**What you get:** your FeedMe POS takes **DuitNow QR** and **card** payments (tap to pay) at the counter through **FassPay**. The money is paid into your bank account **the next working day (T+1)**.\n\n**How it works:**\n1. Apply for **Payment Onboarding (FassPay)** in FeedMe Portal **first**.\n2. Fill in the **Payment Integration Request Form**.\n3. Tell MIPOS.\n\n| Payment | Processing time |\n|---|---|\n| QR payment | around **14 working days** |\n| Card payment | around **30 working days** |\n\n> For customers to pay online for **Table QR, Pickup and Delivery** orders, apply for the Payout Account as well: [Payment Integration (Online): Payout Account for Table QR, Pickup & Delivery](https://feedme-wiki.mipos.me/?category=integration-setup&article=payout-account)",
          "sections": [
            {
              "style": "accordion",
              "title": "In-store Payment Rates",
              "subtitle": "Charged on each payment at the counter",
              "icon": "💰",
              "tone": "green",
              "text": "| Payment method | In-store rate |\n|---|---|\n| Local debit card | 0.5% |\n| Local credit card | 1.1% |\n| Foreign debit card | 3% |\n| Foreign credit card | 3% |\n| DuitNow QR / e-wallet | 0.8% |\n\n- **Local** means a card from a Malaysian bank. **Foreign** means a card from an overseas bank.\n- The rate is a percentage of each payment and is **charged to the merchant**.\n- Cards are **tapped** (NFC): **Visa** and **Mastercard**. E-wallets: Touch 'n Go eWallet, GrabPay, Boost, ShopeePay, Maybank QRPay, Alipay, WeChat Pay and PrestoPay.\n- **Online** orders (Table QR, Pickup, Delivery) have different rates: see [Payment Integration (Online)](https://feedme-wiki.mipos.me/?category=integration-setup&article=payout-account)."
            },
            {
              "style": "accordion",
              "title": "Before You Start",
              "subtitle": "The module and the documents you need",
              "icon": "📋",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Get the Payment Integration Module from MIPOS",
                      "text": "Payment integration needs the **Payment Integration Module** on your FeedMe account. Contact MIPOS to add it **before** you apply, so your application is not delayed.\n\nNew applications use **FassPay**. (Fiuu is no longer offered.)"
                    },
                    {
                      "title": "Prepare your documents",
                      "text": "Your **business registration documents** depend on your business type:\n\n| Business type | Registration documents |\n|---|---|\n| Sole proprietorship or partnership (Peninsular Malaysia & Federal Territories) | SSM certificate (Form B or Form D/E) **not older than 3 months**, with the business and owner details |\n| Sdn Bhd or Berhad | Companies Act 2016: Section 14, 15, 17, 58 and 236(2). Older companies: Form 9, 24, 49 and the Memorandum & Articles. Add Section 58 / 78 if directors or shareholders changed |\n| LLP | Certificate of Registration of LLP and the LLP profile |\n| Sabah sole proprietorship or partnership | Business Registration Certificate / Trade Licence, not older than 3 months |\n| Sarawak sole proprietorship or partnership | Registration Certificate, Borang I and Extract of Registration of Business Name |\n\n**Every business also needs:**\n- **IC** (or passport) of the owner and **every** partner / director, front and back\n- **Bank statement**: every page of the **latest full month** for the business bank account\n- **Shop photos**: front, a close-up of the signboard with **\"Dimiliki oleh\"**, left side, right side, from the entrance looking in and from inside looking out (upper floor: from the staircase)\n- **Company stamp**: a clear designed / digital copy\n\n**Only if needed:** a tenancy agreement (signboard without \"Dimiliki oleh\"), a liquor licence (if you sell liquor), a Letter of Authorisation (no bank statement yet).",
                      "note": "The FassPay form shows the full checklist for your business type in its Step 2. Not sure which business type to choose (e.g. LLP)? Ask MIPOS."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Apply for Payment Onboarding (FassPay)",
              "subtitle": "Payment → Payment Onboarding → FassPay → Apply",
              "icon": "💳",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Payment Onboarding\" and apply for FassPay",
                      "text": "Open the apps menu at the top left and choose **Payment**. Apply **for each outlet**.\n\n1. Click **Payment Onboarding**.\n2. **Choose the outlet** at the top.\n3. **FassPay** shows under *Available for this restaurant*.\n4. Click **Apply**.",
                      "images": [
                        "img/payment-integration/pg-06-onboard-page.webp"
                      ]
                    },
                    {
                      "title": "Step 1: Owner / director",
                      "text": "1. The form has **4 steps**: Outlet Information, Guidelines, Document Submission and Declaration.\n2. **Full name** and **role** of the owner or a director.\n3. **Email** and **contact number**: enter them correctly. FassPay contacts you here, and the number should be on WhatsApp.\n4. **IC number** (foreigners: passport number).",
                      "images": [
                        "img/payment-integration/pg-08-fass-owner.webp"
                      ]
                    },
                    {
                      "title": "Step 1: Outlet and business details, then \"Next\"",
                      "text": "1. **Trading Name**: exactly as shown on your **signboard**. Then the outlet address.\n2. **Full Registered Company Name**: exactly as on **SSM**.\n3. **Type**: choose your business type correctly (Sole Proprietorship, Partnership, Sdn Bhd or Berhad). **It decides which documents you must upload.**\n4. **Business Registration Number**: as on SSM.\n5. **Tax Identification No (TIN)**: your income tax number. SST number is optional.\n6. Tick that the outlet is **at least 80% complete** in renovation, then click **Next**.",
                      "images": [
                        "img/payment-integration/pg-09-fass-outlet.webp"
                      ]
                    },
                    {
                      "title": "Step 2: Read the guidelines",
                      "text": "1. Read the **document checklist for your business type**. Click the ↗ icon to open it in full.\n2. Tick **I/We have read and understand the guidelines above** and click **Next**.",
                      "images": [
                        "img/payment-integration/pg-10-fass-guidelines.webp"
                      ]
                    },
                    {
                      "title": "Step 3: Upload the documents (owner, business)",
                      "text": "1. **IC of the owner / every director**: front and back combined in one image. No watermark, or only an *\"ACSM use only\"* strike-off. The IC should fill most of the picture. Don't photograph a screen.\n2. **Signboard photo**: shows the trading name and **\"Dimiliki oleh\"** with the registered name and number. If it doesn't, upload the full **tenancy agreement**.\n3. **Business registration document**: the full set of SSM documents for your business type (PDF).\n4. **Interior photo**: shows where the **cashier counter** is.\n5. The panel on the right shows tips and correct / wrong examples for each document.",
                      "images": [
                        "img/payment-integration/pg-11-fass-docs-ic.webp"
                      ]
                    },
                    {
                      "title": "Step 3: Bank details and shop photos",
                      "text": "1. **Bank**, **Beneficiary Name** (as on SSM) and **Account Number**: where FassPay pays your money.\n2. **Latest bank statement**: **every page** of the last full month, e.g. applying in September → August statement. The business name must match SSM (PDF).\n3. **5 shop photos**: left, right, front, from the entrance looking in and from inside looking out. Match the sample angle and take them in daylight. See the **examples A–E** below.\n4. **Documents in this step** shows what is still missing.",
                      "images": [
                        "img/payment-integration/pg-12-fass-docs-bank.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Examples",
                  "title": "Example Photos and Bank Statement (from FassPay)",
                  "letters": true,
                  "steps": [
                    {
                      "title": "Shop front: front, left and right",
                      "text": "- **Front view**: the whole shop with its signboard.\n- **Close-up of the signboard**: it must show **\"Dimiliki oleh\"** and your registered business name.\n- **Left view** and **right view** of the shop front.\n\nNo \"Dimiliki oleh\" on your signboard? Upload your **tenancy agreement** too.",
                      "images": [
                        "img/payment-integration/pg-12a-sample-shopfront.webp"
                      ],
                      "note": "Shop **under renovation**? It must be at least **70% ready**, and upload the tenancy agreement."
                    },
                    {
                      "title": "Inside the shop",
                      "text": "- From the **entrance looking in**.\n- From **inside looking towards the entrance**.\n\nShow your business in operation: the counter, tables or products.",
                      "images": [
                        "img/payment-integration/pg-12d-sample-inside.webp"
                      ]
                    },
                    {
                      "title": "Shop on an upper floor",
                      "text": "- The **main door** to the floor, with the signboard.\n- The **staircase** to your shop entrance.\n- The **signboard outside your shop** entrance.",
                      "images": [
                        "img/payment-integration/pg-12b-sample-upper-floor.webp"
                      ]
                    },
                    {
                      "title": "Kiosk in a mall",
                      "text": "**Front**, **left** and **right** views of the kiosk. No \"Dimiliki oleh\" on the kiosk signboard? Upload your **tenancy agreement**.",
                      "images": [
                        "img/payment-integration/pg-12c-sample-kiosk.webp"
                      ]
                    },
                    {
                      "title": "Bank statement",
                      "text": "The latest full month, **every page**. It must clearly show the **business name**, **business address**, **account number** and the **transactions**. The account must be under the **same business** as the application.",
                      "images": [
                        "img/payment-integration/pg-12e-sample-bank-statement.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Next",
                  "title": "Finish the Application",
                  "steps": [
                    {
                      "title": "Step 3: Optional documents, then \"Next\"",
                      "text": "1. **Liquor licence**: required if the outlet sells liquor.\n2. **Letter of Authorisation (Appendix C)**: only if you give just the statement's first page, or the bank account is new and has no statement yet. Click **Download sample**, fill it in, sign it and upload it as a PDF.\n3. Tick the **80% renovation** box again.\n4. Click **Next** to go to **Declaration**.",
                      "images": [
                        "img/payment-integration/pg-13-fass-docs-extra.webp"
                      ]
                    },
                    {
                      "title": "Step 4: Declaration, then \"Submit\"",
                      "text": "1. Read the terms and tick **I/We have read and agree to the Terms & Conditions**.\n2. **Signature**: signed by an **active owner or director**. Signatures from managers, accountants or other staff are not accepted.\n3. **Company stamp**: upload a clear **designed / digital copy**. A **scanned** stamp is not accepted.\n4. Click **Submit**.\n\nIf FassPay needs anything else, the update shows on the **Payment Onboarding** page. Check it every few days."
                    },
                    {
                      "title": "Check the status",
                      "text": "The **Payment Onboarding** page shows each outlet's providers and their status, e.g. *Approved. Your merchant account is being set up.*",
                      "images": [
                        "img/payment-integration/pg-07-onboard-status.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Payment Integration Request Form",
              "subtitle": "Tell FeedMe which outlet and provider",
              "icon": "📝",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Copy your FeedMe Restaurant ID",
                      "text": "In **FeedMe Portal → Settings**:\n1. Click **My business**.\n2. Find your **outlet** in the list.\n3. Click the **copy** icon at the end of its row.\n4. **Copied** appears with the ID. Paste it into the form.",
                      "images": [
                        "img/payment-integration/rid-01-copy-id.webp"
                      ]
                    },
                    {
                      "title": "Fill in the form and submit",
                      "text": "Open the [Payment Integration Request Form](https://feedmepos.sg.larksuite.com/share/base/form/shrlgAmhJe2IP1hzf9dwqYZDsic) and fill in one form **per outlet**:\n\n| Field | What to enter |\n|---|---|\n| Restaurant Name | your outlet name in FeedMe |\n| Country | Malaysia |\n| Restaurant ID | the ID you copied |\n| SSM Registered Name | exactly as on your SSM certificate |\n| Payment Provider | **SOFTSPACE/FASSPAY** |\n| Dealer | **FM035D** |\n\nClick **Submit**."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Tell MIPOS",
              "subtitle": "We follow up with FeedMe for you",
              "icon": "💬",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "WhatsApp the MIPOS POS team",
                      "text": "Tell MIPOS:\n- the **outlet name(s)**\n- that your **FassPay application** and the **request form** are submitted\n- the payments you need: **QR**, **card**, and **online** if you also applied for the Payout Account\n\nWe follow up with FeedMe and let you know when it is approved."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Processing Time & Common Problems",
              "subtitle": "How long it takes and what delays it",
              "icon": "⏱️",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "How long it takes",
                      "text": "| Payment | Processing time |\n|---|---|\n| QR payment | around **14 working days** |\n| Card payment | around **30 working days** |\n\nCard payments take longer to approve than QR payments. If FassPay asks for a corrected or extra document, it takes longer: send it as soon as you can. Updates show on the **Payment Onboarding** page."
                    },
                    {
                      "title": "Common reasons for delays",
                      "text": "- The form is signed by someone who is **not an active owner or director**\n- **SSM expired**, or older than 3 months (sole proprietorship / partnership)\n- Bank statement **not the latest month**, pages missing, or the account number is not visible\n- Bank account **not in the business name**\n- Company name shortened, or the **brand name** used instead of the registered name\n- **Wrong business type** chosen, so the wrong documents were uploaded\n- Photos or documents unclear, incomplete, or a **scanned** company stamp"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "payout-account",
          "title": "Payment Integration (Online): Payout Account for Table QR, Pickup & Delivery",
          "description": "Let customers pay online for Table QR, Pickup and Delivery orders: online rates, the 4 documents, applying for the Payout Account in FeedMe Portal and processing time.",
          "tags": [
            "payout account",
            "online payment",
            "e-payment",
            "payment integration",
            "table qr",
            "pickup",
            "delivery",
            "ordering",
            "payment rates",
            "fees",
            "payment integration online"
          ],
          "icon": "🏦",
          "intro": "**What it is:** the bank account FeedMe pays your **online payments** into. Online payments are orders that customers pay for through the **FeedMe link**: **Table QR, Pickup and Delivery**. The money reaches your bank account **the next working day (T+1)**.\n\n**How it works:**\n1. Apply for the **Payout Account** in FeedMe Portal **first**.\n2. Tell MIPOS.\n\n| Payment | Processing time |\n|---|---|\n| QR payment | around **14 working days** |\n| Card payment | around **30 working days** |\n\n> To take **DuitNow QR and card payments at the counter**, apply for FassPay as well: [Payment Integration (Offline): DuitNow QR & Card at the Counter (FassPay)](https://feedme-wiki.mipos.me/?category=integration-setup&article=payment-integration)",
          "sections": [
            {
              "style": "accordion",
              "title": "Online Payment Rates",
              "subtitle": "Charged on each online payment",
              "icon": "💰",
              "tone": "green",
              "text": "| Payment method | Online rate |\n|---|---|\n| Local debit card | 2% |\n| Local credit card | 2% |\n| Foreign debit card | 3.5% |\n| Foreign credit card | 3.5% |\n| DuitNow / e-wallet | 2% |\n\n- **Local** means a card from a Malaysian bank. **Foreign** means a card from an overseas bank.\n- The rate is a percentage of each payment and is **charged to the merchant**.\n- Cards: **Visa** and **Mastercard**. E-wallets: Touch 'n Go eWallet, GrabPay, Boost, ShopeePay, Maybank QRPay, Alipay, WeChat Pay and PrestoPay.\n- Payments **at the counter** (FassPay) have lower rates: see [Payment Integration (Offline)](https://feedme-wiki.mipos.me/?category=integration-setup&article=payment-integration)."
            },
            {
              "style": "accordion",
              "title": "Before You Start",
              "subtitle": "The module and the 4 documents",
              "icon": "📋",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Get the Payment Integration Module from MIPOS",
                      "text": "Payment integration needs the **Payment Integration Module** on your FeedMe account. Contact MIPOS to add it **before** you apply, so your application is not delayed."
                    },
                    {
                      "title": "Prepare 4 documents",
                      "text": "| Document | What it must show |\n|---|---|\n| **Exterior photo** | The whole shop front, with the signboard and **\"Dimiliki oleh\"** clearly readable |\n| **Bank statement** (PDF) | The page with the bank name, account number and **account holder name** |\n| **SSM certificate (Form D)** (PDF) | The registered company name and number. **Sabah:** your Business Registration Certificate |\n| **IC of the key person** | Front and back of the owner's or a director's IC (or passport) |\n\n**The names must all match:** the company name you enter, the bank account holder name, the SSM certificate and the bank statement.\n\n**Files:** photos as .jpg, .jpeg, .png or .webp. The file ending must be in small letters (.jpg, not .JPG).",
                      "note": "No \"Dimiliki oleh\" on your signboard, and the signboard name is different from your SSM or FeedMe outlet name? Take a photo in front of the shop **holding your menu and SSM Section 17** instead. Don't add \"Dimiliki oleh\" to the photo with an app."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Apply for the Payout Account",
              "subtitle": "Payment → Payout Account → Ordering → Apply",
              "icon": "🏦",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open \"Payout Account\" and click \"Apply\" on the outlet",
                      "text": "Open the apps menu at the top left and choose **Payment**.\n\n1. Click **Payout Account**.\n2. **Marketing** is only for sales in a Connect online store. You don't need it for Table QR, Pickup and Delivery.\n3. **Ordering**: each outlet has its own account.\n4. **Status** shows *Not set up*, *Pending* or *Approved*.\n5. Click **Apply** on the outlet.",
                      "images": [
                        "img/payment-integration/pg-01-payout-page.webp"
                      ]
                    },
                    {
                      "title": "Step 1: Account and business",
                      "text": "1. **Account type**: **Ordering**.\n2. **Restaurant**: the outlet.\n3. **Registration No** and **Company Name**: copy them **exactly** from your SSM certificate, e.g. with *Sdn. Bhd.* or *Enterprise* and no extra spaces. Not your shop's brand name. (Sabah: use your Business Registration number and name.)\n4. The box on the right lists the common reasons for delays.\n5. Click **Continue**.",
                      "note": "Another outlet of the same company? Use **Copy from an existing account** in the form, then change only the outlet and upload its photo.",
                      "images": [
                        "img/payment-integration/pg-02-payout-step1.webp"
                      ]
                    },
                    {
                      "title": "Step 2: Bank account",
                      "text": "1. **Bank** and account **Type**, e.g. *Current account*.\n2. **Account Number**: digits only, no spaces or dashes.\n3. **Holder Name**: the company name, e.g. *SAMPLE ENTERPRISE*.\n4. The holder name must match the company name in Step 1, your SSM certificate and your bank statement. An account in the owner's personal name will not match a company and delays approval.\n\nClick **Continue**.",
                      "images": [
                        "img/payment-integration/pg-03-payout-step2.webp"
                      ]
                    },
                    {
                      "title": "Step 3: Key person",
                      "text": "1. **Name**: the owner or a director, as on their IC.\n2. **Phone No**.\n3. **Email**: one that someone checks **every day**. Review results and payout notices are sent here.\n\nClick **Continue**.",
                      "images": [
                        "img/payment-integration/pg-04-payout-step3.webp"
                      ]
                    },
                    {
                      "title": "Step 4: Upload 4 documents, then review and submit",
                      "text": "1. **Exterior Photo**: the whole shop front with the signboard readable.\n2. **Bank Statement**: the first page showing the bank name, account number and holder name (PDF). You may hide the transactions.\n3. **SSM Certificate (Form D)** of the company in Step 1 (PDF).\n4. **Authorised Person IC**: front and back of the key person's IC or passport.\n5. **Upload tips**: all four corners of the page visible, text sharp, no password-protected PDFs, no screenshots cropped to hide the holder name.\n\nClick **Continue**, check everything on **Step 5: Review** and submit. The status changes to **Pending**.",
                      "images": [
                        "img/payment-integration/pg-05-payout-step4.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Tell MIPOS",
              "subtitle": "We follow up with FeedMe for you",
              "icon": "💬",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "WhatsApp the MIPOS POS team",
                      "text": "Send MIPOS the **outlet name(s)** and tell us the Payout Account is submitted (status **Pending**). We follow up with FeedMe and let you know when it is **Approved**.\n\n| Payment | Processing time |\n|---|---|\n| QR payment | around **14 working days** |\n| Card payment | around **30 working days** |"
                    },
                    {
                      "title": "Common reasons for delays",
                      "text": "- The bank account holder name doesn't match the company name, e.g. the account is in the **owner's personal name**\n- The **brand name** is used instead of the registered company name, or the name is shortened\n- The bank statement is cropped, so the holder name or account number can't be seen\n- The exterior photo doesn't show the signboard clearly, or \"Dimiliki oleh\" was added with an app\n- The wrong kind of file, e.g. a photo of the bank statement instead of a PDF, or a password-protected PDF"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "delivery-integration",
          "title": "Delivery Integration: GrabFood, foodpanda & ShopeeFood",
          "description": "Get GrabFood, foodpanda and ShopeeFood orders straight into FeedMe POS: what to prepare, where to find each Store ID, the DPI Request Form and approval time.",
          "tags": [
            "delivery integration",
            "dpi",
            "grabfood",
            "grab",
            "foodpanda",
            "shopeefood",
            "shopee",
            "store id",
            "merchant id",
            "catalog",
            "delivery platform"
          ],
          "icon": "🛵",
          "intro": "**What you get:** orders from **GrabFood, foodpanda and ShopeeFood** come straight into your FeedMe POS.\n\n**How it works:**\n1. Prepare your store details for each platform.\n2. Fill in the **DPI Request Form**.\n3. Tell MIPOS. FeedMe checks the details. Approval takes about **1–2 weeks**.\n\n> After the integration, change your delivery menu in **FeedMe Portal** only. You can no longer edit it on the delivery platform: all delivery menus follow your FeedMe menu settings.",
          "sections": [
            {
              "style": "accordion",
              "title": "Before You Start",
              "subtitle": "What your account needs",
              "icon": "📋",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Check your FeedMe plan",
                      "text": "Delivery integration needs **FeedMe Premium POS** or the **foodpanda Integration Module** on your FeedMe account. Ask MIPOS if you are not sure which one you have."
                    },
                    {
                      "title": "Your delivery menu comes from a catalog",
                      "text": "Each platform shows the menu of the **catalog** you choose in FeedMe (items, prices, photos and availability). Set up the catalog first: [Catalog (Menus for Delivery & Other Channels)](https://feedme-wiki.mipos.me/?category=menu-setup&article=catalog-guide)."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Prepare Your Store Details",
              "subtitle": "For each platform and each outlet",
              "icon": "🗂️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Details to prepare",
                      "text": "For **each** platform and outlet:\n\n| Detail | Example |\n|---|---|\n| **Store link** | foodpanda: *https://www.foodpanda.my/restaurant/v8e5/...* |\n| **Store name** on the platform | *ABC Restaurant Cheras* |\n| **Store ID** (merchant ID) | GrabFood *1-C32UMBD2ATAVTN* · foodpanda *y653* · ShopeeFood *20468480* |\n| **Catalog** in FeedMe for this platform | *GrabFood Menu* |\n| **Commission (%)** the platform charges | for reference only |\n\n**foodpanda only:** running a discount campaign? Also note each campaign's **name**, **date range** and the **% you pay** (vendor share).\n\n**Send them to MIPOS:** tap **Copy**, paste into WhatsApp, fill in each line and send it to us.\n\n```copy Details to send to MIPOS\nDelivery Integration: please share these details\n(one set for each platform and each outlet)\n\nRestaurant name in FeedMe:\nFeedMe Restaurant ID:\nDelivery platform (GrabFood / foodpanda / ShopeeFood):\nStore name on the platform:\nStore ID (merchant ID):\nStore link:\nCatalog in FeedMe for this platform:\nCommission (%):\nIntegrated with FeedMe before? (Yes / No):\nfoodpanda discount campaigns (name, date range, % you pay):\n```"
                    },
                    {
                      "title": "GrabFood: find the Store ID",
                      "text": "In the **GrabMerchant** app:\n1. Tap **More**.\n2. Tap **Store**.\n3. **Store ID** is at the bottom. Tap the copy icon.",
                      "images": [
                        "img/delivery-integration/dl-02-grab-id.webp"
                      ]
                    },
                    {
                      "title": "ShopeeFood: find the Store ID",
                      "text": "In the **Shopee Partner** app:\n1. Tap the **profile** icon.\n2. Open the **Store** tab.\n3. Tap **Basic Information**.\n4. **Store ID** is under your store name.",
                      "images": [
                        "img/delivery-integration/dl-03-shopee-id.webp"
                      ]
                    },
                    {
                      "title": "foodpanda: find the Store ID",
                      "text": "On the **Panda Partner** website:\n1. Click **Settings**.\n2. Click **User Management**.\n3. Open the **Hierarchy** tab.\n4. The Store ID is the code in brackets after your branch, e.g. *Branch (Main) (h0s4)* → **h0s4**.",
                      "images": [
                        "img/delivery-integration/dl-04-foodpanda-id.webp"
                      ]
                    },
                    {
                      "title": "Your FeedMe Restaurant ID",
                      "text": "In **FeedMe Portal → Settings**:\n1. Click **My business**.\n2. Find your **outlet** in the list.\n3. Click the **copy** icon at the end of its row.\n4. **Copied** appears with the ID. Paste it into the form.",
                      "images": [
                        "img/payment-integration/rid-01-copy-id.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Fill In the DPI Request Form",
              "subtitle": "One form per platform per outlet",
              "icon": "📝",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Fill in the form and submit",
                      "text": "Open the [DPI Request Form](https://feedmepos.sg.larksuite.com/share/base/form/shrlgxClo6NOksvxZGGsY8iy32b) and fill in one form **per platform per outlet**:\n\n| Field | What to enter |\n|---|---|\n| Country | MALAYSIA |\n| Restaurant Name In FeedMe | your outlet name in FeedMe |\n| FeedMe Restaurant ID | the ID you copied |\n| Delivery Platform | Grab Food, Food Panda or Shopee Food |\n| Catalogue Used in FeedMe | the catalog for this platform |\n| Store Name in Delivery Platform | the store name |\n| DP Merchant ID | the Store ID |\n| Store Link | the store link |\n| Commission (%) | the platform's commission |\n| DPI Remarks | foodpanda discount campaigns, or anything FeedMe should know |\n| Dealer | **FM035D** |\n\nTick **Reintegration** if this store was integrated before, or **Additional Store** if you are adding another outlet. Click **Submit**.",
                      "note": "Prefer not to fill it in yourself? Copy the list in **Step 1**, fill it in and WhatsApp it to MIPOS. We will submit the form for you."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Tell MIPOS",
              "subtitle": "FeedMe checks your details",
              "icon": "💬",
              "tone": "purple",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "WhatsApp the MIPOS POS team",
                      "text": "Tell MIPOS the form is submitted. We ask FeedMe to check that the details are valid.\n\nOnce they are, approval takes about **1–2 weeks**. After that, delivery orders come into your POS automatically. MIPOS will let you know."
                    },
                    {
                      "title": "After the integration",
                      "text": "- Change delivery items, prices and availability in **FeedMe Portal** (in the catalog), not on the delivery platform.\n- Adding another outlet or platform later? Fill in a new form and tick **Additional Store**."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "e-invoice-integration",
          "title": "E-Invoice Integration: LHDN e-Invoice through FeedMe (MyInvois)",
          "description": "Let FeedMe submit your e-invoices to LHDN: set up the E-Invoice profile in FeedMe Portal, add FeedMe as your intermediary in MyInvois, run the test submission and tell MIPOS.",
          "tags": [
            "e-invoice",
            "einvoice",
            "lhdn",
            "myinvois",
            "mytax",
            "intermediary",
            "tin",
            "sst",
            "msic",
            "tax",
            "consolidated"
          ],
          "icon": "🧾",
          "intro": "**What it does:** FeedMe consolidates your sales and submits your e-invoice to **LHDN every month**, as your **intermediary**.\n\n**How it works:**\n1. Set up the **E-Invoice profile** for each outlet in FeedMe Portal.\n2. Add **FeedMe as intermediary** in the **MyInvois portal**.\n3. Run the **test submission** and tell MIPOS. FeedMe verifies your profile and confirms your start date.",
          "sections": [
            {
              "style": "accordion",
              "title": "Before You Start",
              "subtitle": "What you need",
              "icon": "📋",
              "tone": "gray",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Details and access you need",
                      "text": "- Your business **Registration Name** (as on SSM), **Register no.** (12-digit SSM format), **TIN** and **SST number** (if registered)\n- Your **MSIC code**, e.g. *56101 Restaurants*\n- A **MyTax** login (your IC number) with the **director / business owner** role for the company\n\nThe names and numbers must be **exactly the same** in FeedMe and in MyInvois.",
                      "note": "No role for the company in MyTax yet? Apply early: approval takes about **3–5 working days** (see Step 2)."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 1: Set Up the E-Invoice Profile in FeedMe Portal",
              "subtitle": "Settings → E-invoice → Setting",
              "icon": "⚙️",
              "tone": "blue",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Open Settings in FeedMe Portal",
                      "text": "Log in to **FeedMe Portal**.\n1. Click the **apps menu** at the top left.\n2. Click **Settings** at the bottom.",
                      "images": [
                        "img/pos-setup/st-01-apps-settings.webp"
                      ]
                    },
                    {
                      "title": "Open \"E-invoice\" and click \"Setting\"",
                      "text": "1. Click **E-invoice** on the left.\n2. Click **Setting** at the top right.",
                      "images": [
                        "img/e-invoice-integration/ei-01-einvoice-page.webp"
                      ]
                    },
                    {
                      "title": "Edit your outlet's profile",
                      "text": "The **E-Invoice Integration** panel opens.\n1. **Each outlet** has its own profile. It shows *Not activated* until FeedMe activates it.\n2. Click the **pencil** to edit it.\n3. **Membership store**: set it up too if you sell **marketing bundle** packages to customers.\n4. **Exempted tax reason**: see the last step below.",
                      "images": [
                        "img/e-invoice-integration/ei-02-profiles.webp"
                      ]
                    },
                    {
                      "title": "General info and business identity",
                      "text": "1. **Registration Name**: as registered with **SSM**, not your trading name.\n2. **Phone no** and **Email** of the business.\n3. **Register no.**: 12-digit SSM format. Click **Search LHDN** to verify it and your TIN with LHDN. This is needed before activation.\n4. **TIN no.**: e.g. *IG115002000* (sole proprietor) or *C20880050010* (company).",
                      "images": [
                        "img/e-invoice-integration/ei-03-profile-general.webp"
                      ]
                    },
                    {
                      "title": "MSIC code, SST and address",
                      "text": "1. **MSIC code**: your business activity, e.g. *56101 Restaurants and restaurant cum night clubs*.\n2. **SST Register no.**: enter **NA** if you are not registered for SST.\n3. **Address** of the outlet.",
                      "images": [
                        "img/e-invoice-integration/ei-04-profile-tax.webp"
                      ]
                    },
                    {
                      "title": "Save the profile",
                      "text": "1. Click **Save profile**.\n2. **Save & Test Submit**: do this **after Step 2**, once FeedMe is your intermediary (see Step 3).\n3. **Activation** shows what is still missing. FeedMe staff verify your profile and confirm your start date with you.",
                      "images": [
                        "img/e-invoice-integration/ei-05-profile-activate.webp"
                      ]
                    },
                    {
                      "title": "Reasons for 0% SST items (if you have any)",
                      "text": "Items that are **SST exempted (0%)** need a reason on the e-invoice. In the **E-Invoice Integration** panel, under **Exempted tax reason**:\n1. Click the pencil on **Menu items** (or **Marketing bundle**).\n2. Enter the **Exempted reason** for each item. Tick *Show exempted only* to see just those items.\n3. Click **Save settings**.\n\nLeft empty, FeedMe submits the reason as **NA**."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 2: Add FeedMe as Intermediary in MyInvois",
              "subtitle": "In the LHDN MyTax / MyInvois portal",
              "icon": "🏛️",
              "tone": "amber",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Log in to MyTax and check your role",
                      "text": "1. Go to [mytax.hasil.gov.my](https://mytax.hasil.gov.my/) and log in with your **IC number**.\n2. Click **Profile → Role Application**.\n3. Scroll down and check that you are registered in your **company's list**.\n4. Not registered? Choose **New Application** and your **Type of Role**, e.g. *Directors of the company / organization administrator* (company) or *Business Owner* (sole proprietorship).",
                      "note": "MyTax approves a role application in about **3–5 working days**. Continue only after it is approved."
                    },
                    {
                      "title": "Open MyInvois and switch to your company",
                      "text": "1. Click **MyInvois**. First time? Scroll down, click **Continue**, check your details, click **Save** and then **Finish Setup**.\n2. Click the **dropdown at the top right** → **Switch Taxpayer**.\n3. Choose your **company name** and click **Switch**. Not in the list? Your role application is not approved yet.\n4. Click **View Taxpayer Profile** and check that **Taxpayer Name** shows your company."
                    },
                    {
                      "title": "Update the taxpayer profile",
                      "text": "Click the **edit** icon and fill in:\n- **SST Registration Number**: **NA** if not registered for SST\n- **Tourism Tax Registration Number**: **NA** if not registered"
                    },
                    {
                      "title": "Add FeedMe as intermediary",
                      "text": "Click **Intermediaries → Add Intermediary** and enter FeedMe's details exactly:\n\n| Field | Enter |\n|---|---|\n| TIN | **C25817841080** |\n| BRN | **201801046117** |\n| Taxpayer Name | **FEEDME POS SDN.BHD.** |\n\nThen:\n1. Fill in the **Captcha** and click the **Search** icon. FeedMe must show with status **Active**. Click **Continue**.\n2. **Date range**: from **today** to **5 years** later.\n3. Turn on **All Permissions** and save.\n4. FeedMe now shows in your **Intermediaries** with status **Active**.",
                      "note": "Taxpayer Name: no space in \"SDN.BHD.\", and keep both dots."
                    },
                    {
                      "title": "Screenshots of every MyInvois step",
                      "text": "FeedMe's step-by-step guide with screenshots: [How to add FeedMe as intermediary in MyInvois](https://scribehow.com/viewer/How_To_Add_FeedMe_as_Intermediary_In_MyInvois_Portal__XjtXLm5GQk6FStB7tltsBw)."
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Step 3: Test Submission & Tell MIPOS",
              "subtitle": "Check the link with LHDN, then we activate it",
              "icon": "✅",
              "tone": "green",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Run the test submission",
                      "text": "Back in **FeedMe Portal → Settings → E-invoice → Setting**, edit the outlet and click **Save & Test Submit**. It sends a **zero-value** test document to LHDN through FeedMe.\n\nThe integration works only when the test submission record shows **Valid**."
                    },
                    {
                      "title": "WhatsApp the MIPOS team",
                      "text": "Tell MIPOS when Steps 1 and 2 are done. We ask FeedMe to verify your profile. FeedMe confirms your **start date** and activates e-invoice. From then on, your sales are consolidated and submitted **every month**."
                    },
                    {
                      "title": "More outlets?",
                      "text": "Set up the **profile** and run the **test submission** for each outlet. FeedMe needs to be added as intermediary only **once per company** (TIN)."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "e-invoice-setup",
          "title": "E-Invoice Introduction & Setup Guide",
          "description": "Complete guide to Malaysia e-invoicing with FeedMe — setup, integration flow, cancellation rules, and submission records.",
          "tags": [
            "integration",
            "e-invoice",
            "einvoice",
            "myinvois",
            "lhdn",
            "tax"
          ],
          "scribeEmbed": "https://scribehow.com/embed/_FeedMe_E-Invoice_Introduction_Setup_Guide__JNbhkVxKQ0uihIFbYe83hg",
          "sections": [
            {
              "title": "Overview",
              "text": "This guide covers the complete FeedMe e-invoice integration with Malaysia's MyInvois system. It explains how to set up your account, understand the types of e-invoices, and manage submissions.\n\n> **📌 Note:** Invoice over RM10k is compulsory to claim as individual submission (effective starting 1st Jan 2026)."
            },
            {
              "title": "Step 1 — Add FeedMe as Intermediary in MyInvois Portal",
              "text": "Ensure you have added FeedMe as intermediary and granted all necessary permissions with the following details:\n\n| **TIN** | C25817841080 |\n| **BRN** | 201801046117 |\n| **Taxpayer Name** | FEEDME POS SDN. BHD. |\n\n[📖 How to Add FeedMe as Intermediary in MyInvois Portal →](https://scribehow.com/viewer/How_to_Access_MyInvois_on_MyTax__XjtXLm5GQk6FStB7tltsBw)"
            },
            {
              "title": "Step 2 — Setup E-Invoice Profile in FeedMe Portal",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Configure E-Invoice Settings",
                      "text": "Ensure you have added e-invoice for restaurants, marketing store, and exempted tax reason.\n\n[📖 How to Setup E-Invoice Profile in FeedMe Portal →](https://scribehow.com/viewer/Update_E-Invoice_Settings_and_Profile_Information__E7Is_Z7OTcyNEeCH4KDp0Q)"
                    },
                    {
                      "title": "Request Activation",
                      "text": "Notify your FeedMe Account Manager in the WhatsApp group for test submission and activation.\n\n[📖 How to Identify if FeedMe Successfully Activated E-Invoice →](https://scribehow.com/viewer/Feedme_activate_einvoice__fg22Hw3tTAy9miymLrhZzQ)"
                    }
                  ]
                }
              ]
            },
            {
              "title": "Things to Know",
              "text": "### Involved Parties\n\n- **Merchant** — as Taxpayer\n- **Customer** — as Buyer\n- **FeedMe** — as Intermediary (helps merchant submit invoice)\n- **MyInvois** — Platform to store submitted invoices\n- **MyTax** — Platform for tax information and MyInvois access\n\n### Types of E-Invoices\n\n- **Individual e-invoice** — Contains both supplier and customer details. Customers must claim for tax within the same month. After consolidated, merchants can reject late claims. E-invoices mainly serve as a validation mechanism; income/expense recognition follows existing accounting standards.\n- **Consolidated e-invoice** — Contains only supplier details. Unclaimed invoices are grouped and must be submitted within 7 days after month-end (e.g., August sales by 7th September). FeedMe will auto-submit starting the 2nd day of the following month. If submission fails, the system retries and sends email reminders until the 7-day deadline.\n\n### Cancel (Void) or Resubmit E-Invoice\n\n!! **⚠️ MyInvois allows cancellation only within 72 hours** of validation. After that, amendments can only be made via refund note, credit note, or debit note.\n\n#### Individual Submission Cancellation\n\n- **Customer (Buyer):** Must cancel the claim in MyInvois. Once the merchant approves, customer can rescan the FeedMe Receipt QR and refresh the claim link to resubmit.\n- **Merchant (Taxpayer):** Can directly cancel an individual e-invoice in MyInvois.\n\n#### Consolidated Submission Cancellation\n\n- **FeedMe Portal:** Does **NOT** support cancellation of consolidated submissions.\n- **Merchant (Taxpayer):** Can cancel consolidated e-invoices in MyInvois. However, the cancellation **WILL NOT SYNC BACK** to FeedMe."
            },
            {
              "title": "Integration Flow",
              "text": "1. FeedMe acts as an intermediary for merchants to sync and submit consolidated e-invoices within **7 calendar days** after month-end to MyInvois.\n2. E-invoices record sales on the day — draft bills not yet checked out will still be sent. **Checkout bills on the same day they are issued.**\n3. End users can submit individual e-invoice claims by scanning the QR code on FeedMe Receipts (POS V7+).\n4. Consolidated e-invoice submission runs after month-end, starting from the **2nd of each month at 1:00 AM**.\n5. If draft bills are found, FeedMe will **not submit** for that day and will send an email notification. The system retries daily at 1:00 AM until the 7th of the month.\n6. If draft bills remain unclosed by the **7th of the month**, the system will submit them based on the recorded amount at that time.\n7. Failed consolidated submissions trigger an email reminder to your restaurant email.\n8. For errors discovered after 72 hours, email **support@feedme.com** for resubmission assistance.\n\n### Third-Party Integrated Invoice Exclusions\n\n! **Delivery Integration Order (DPI) Exclusion**\n!\n! DPI orders are excluded from FeedMe sales submission because sales are already generated by the delivery platform. This applies to order numbers with prefixes like **\"GF\", \"SPF\", \"FP\"**, etc.\n!\n! **⚠️ Warning:** If tables are named \"Grab Food\" etc., they will NOT be filtered and may cause duplicate submissions. Remove these tables and enable the delivery platform feature instead.\n\n### FeedMe Express (FM) Orders\n\nFor FeedMe Express orders, FeedMe acts as the order provider and the e-invoice will be issued directly by FeedMe to the end user.\n\n### Payout Account Settled Amount\n\n- **Online Transactions:** FeedMe will issue an e-invoice to the merchant for online transaction fees.\n- **Offline Transactions with FeedMe:** FeedMe will issue an e-invoice to the merchant.\n- **Offline Transactions with Fiuu Payment Gateway:** Fiuu will issue an e-invoice directly to the merchant."
            },
            {
              "title": "View Submission Records",
              "text": "- **FeedMe Portal:** Check and download e-invoice submission records. [Guide →](https://scribehow.com/viewer/How_To_Check_and_Download_E-Invoice_From_FeedMe_Portal__T1m96stfREWsXEeAdiI7xg)\n- **MyInvois Portal:** View all submissions. Look for channel **Intermediary ERP** and Submitter **C25817841080** to find FeedMe submissions."
            }
          ]
        },
        {
          "id": "autocount-integration",
          "title": "AutoCount Accounting Integration",
          "description": "Export FeedMe sales data and import into AutoCount via Excel — with step-by-step mapping and import guide.",
          "tags": [
            "integration",
            "accounting",
            "autocount",
            "excel",
            "import"
          ],
          "sections": [
            {
              "title": "Overview",
              "text": "Simplify your accounting tasks by exporting sales data from FeedMe POS and importing it into **AutoCount** using Excel templates. This integration uses the **Excel Import** method.\n\n> **📌 Key Info**\n>\n> - **Integration Type:** Excel Import (manual download & import)\n> - **Data Capture:** 12:00 AM – 11:59 PM daily. Over-day data splits by bill time.\n> - **Tax Adjustments:** SST/SV and rounding handled automatically."
            },
            {
              "title": "Step 1 — Obtain Account Codes",
              "text": "Gather the following **Account Codes** from your AutoCount software before starting:\n\n| Code Type | Description |\n|---|---|\n| Sales Account Code | Revenue account for sales transactions |\n| Debtor Account Code | Accounts receivable / debtor code |\n| Rounding Account Code | For rounding adjustments |\n| Multi-charges | Service Charge, etc. |\n| Discount Account Code | For discount entries |\n| Payment Method Codes | Cash, Credit Card, E-Wallet, etc. |"
            },
            {
              "title": "Step 2 — Choose Grouping Method",
              "text": "Decide how sales data should be grouped when exported:",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Group by Day",
                      "text": "One invoice per day. Payments are created as separate receipts. Best for simple daily summaries."
                    },
                    {
                      "title": "Group by Invoice",
                      "text": "Every single FeedMe receipt is synced as an individual entry. Best for detailed transaction tracking."
                    },
                    {
                      "title": "Group by Day & Category",
                      "text": "Daily invoices with products mapped to category-specific sales codes (e.g., Food vs. Beverages pointing to different accounts)."
                    }
                  ],
                  "letters": true
                }
              ]
            },
            {
              "title": "Step 3 — Setup in FeedMe Portal",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add Integration",
                      "text": "In FeedMe Portal, go to **Integration → Add Integration** and select **AutoCount** from the App dropdown. Enter a name for this integration.",
                      "images": [
                        "img/autocount_add_integration.png"
                      ]
                    },
                    {
                      "title": "Configure General Settings",
                      "text": "Select your **Location** and preferred **Grouping Method** from the General tab.",
                      "images": [
                        "img/autocount_general_settings.png"
                      ]
                    },
                    {
                      "title": "Map Account Codes",
                      "text": "Map your AutoCount account codes to FeedMe categories:\n\n- **Items:** Sales, Discount, Service Charge account codes\n- **Taxes:** SST_SV, SST_EX, and other tax codes\n- **Payments:** Cash, Credit Card, FoodPanda, GrabFood, DuitNow, etc.",
                      "images": [
                        "img/autocount_mapping.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 4 — Preview & Export",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Preview Data",
                      "text": "Go to the **Preview** tab, select a date range, and verify the data looks correct. The table shows columns for Date, Doc No, Item Account, Tax Code, and amounts.\n\n*Note: When using \"Group by Day\", the Doc No is displayed by date.*",
                      "images": [
                        "img/autocount_preview.png"
                      ]
                    },
                    {
                      "title": "Download Excel File",
                      "text": "Click the **Download** button to export the Excel file. The file contains separate sheets for **AR Invoice** and **AR Payment**.",
                      "images": [
                        "img/autocount_import_excel.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 5 — Import into AutoCount",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Import Excel Files",
                      "text": "In AutoCount, go to **File → Import and Export → Import from Excel** and import the following:\n\n- **Import A/R Invoice** — Sales invoices\n- **Import A/R Payment** — Payment receipts\n- **Import A/R Credit Note** — Refunds/credits\n- **Import A/R Refund** — Refund entries",
                      "images": [
                        "img/autocount_import_menu.png"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "sql-integration",
          "title": "SQL Accounting Integration",
          "description": "Export FeedMe sales data and import into SQL Accounting via Excel templates — with mapping and import guide.",
          "tags": [
            "integration",
            "accounting",
            "sql",
            "excel",
            "import"
          ],
          "sections": [
            {
              "title": "Overview",
              "text": "Simplify your accounting by exporting sales data from FeedMe POS using Excel templates recognized by the **SQL Accounting** import program.\n\n> **📌 Key Info**\n>\n> - **Integration Type:** Excel Import (manual download & import)\n> - **Data Capture:** 12:00 AM – 11:59 PM daily.\n> - **Tax Adjustments:** SST/SV and rounding handled automatically."
            },
            {
              "title": "Step 1 — Obtain Account Codes",
              "text": "Gather the following codes from your SQL Accounting software:\n\n- Sales Account Code\n- Debtor Account Code\n- Rounding Account Code\n- Multi-charges (Service Charge, etc.)\n- Discount Account Code\n- Payment Method Codes (Cash, Credit Card, E-Wallet, etc.)"
            },
            {
              "title": "Step 2 — Choose Grouping Method",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Group by Day",
                      "text": "One invoice per day with separate receipts for each payment type."
                    },
                    {
                      "title": "Group by Invoice",
                      "text": "Every receipt synced as an individual entry for detailed tracking."
                    },
                    {
                      "title": "Group by Day & Category",
                      "text": "Daily invoices categorized by product types to different sales codes."
                    }
                  ],
                  "letters": true
                }
              ]
            },
            {
              "title": "Step 3 — Setup in FeedMe Portal",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add Integration",
                      "text": "In FeedMe Portal, go to **Integration → Add Integration** and select **SQL** from the App dropdown.",
                      "images": [
                        "img/sql_add_integration.png"
                      ]
                    },
                    {
                      "title": "Create Initial Record",
                      "text": "Click **\"Update\"** once to create the record, which will then reveal the mapping fields."
                    },
                    {
                      "title": "Configure General Settings",
                      "text": "Enter the integration **Name**, select your **Location**, choose the **Grouping Method**, and enter the **Debtor Code**."
                    },
                    {
                      "title": "Map Account Codes",
                      "text": "Input the relevant codes for:\n\n- **Items:** Discount, Sales account codes\n- **Taxes:** SST_SV, SST_EX codes\n- **Payments:** Cash, FeedMe, DuitNow, Credit Card, FoodPanda, GrabFood, etc.\n\n> 💡 **Tip:** Use the **refresh icon** to repopulate mapping fields. Use the **\"+\"** icon to manually add payment methods if they are not listed.",
                      "images": [
                        "img/sql_general_settings.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 4 — Preview & Export",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Preview & Download",
                      "text": "Go to the **Preview** page, select your date range, verify the data, and click the **Download** button.\n\n*Note: The `Doc No` field will reflect the FeedMe receipt number when grouping by invoice (e.g., IV-1303).*",
                      "images": [
                        "img/sql_preview.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 5 — Import into SQL",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Import via SQL Program",
                      "text": "Use the SQL **\"XLS n MDB Import\"** program to upload the downloaded Excel files:\n\n- Navigate to **Maintain Customer → Customer Invoice → Customer Payment**\n- Import the AR Invoice and AR Payment data",
                      "images": [
                        "img/sql_import.png"
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "bukku-integration",
          "title": "BUKKU Accounting Integration (API)",
          "description": "Automate sales data sync from FeedMe to BUKKU via API — with account mapping, MyInvois settings, and upload guide.",
          "tags": [
            "integration",
            "accounting",
            "bukku",
            "api",
            "auto-sync"
          ],
          "sections": [
            {
              "title": "Overview",
              "text": "Automate the transfer of sales, payments, and inventory data from FeedMe POS directly to **BUKKU** via API integration. This eliminates manual data entry and minimizes errors.\n\n> **📌 Key Info**\n>\n> - **Integration Type:** API (automatic sync)\n> - **Data Capture:** 12:00 AM – 11:59 PM daily.\n> - **Tax Adjustments:** SST/SV and rounding handled automatically."
            },
            {
              "title": "Step 1 — Obtain BUKKU Account Codes",
              "text": "From your BUKKU Chart of Accounts, gather codes for:\n\n| Account | Purpose |\n|---|---|\n| Contact (Customer) | Customer/debtor account |\n| Sales | Revenue account |\n| Service Charge | Service charge account |\n| Rounding | Rounding adjustments |\n| Discount Allowed | Discount entries |\n\nAlso check **Tax Codes** (e.g., SST_SV, SST_EX) under **Company Settings**."
            },
            {
              "title": "Step 2 — Get BUKKU API Access",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Enable API Access",
                      "text": "In BUKKU, go to **Control Panel → Integration** and switch on **\"API Access\"**.",
                      "images": [
                        "img/bukku_api_access.png"
                      ]
                    },
                    {
                      "title": "Copy Credentials",
                      "text": "Copy the **Access Token** and **Subdomain** displayed on the integration page."
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 3 — Setup in FeedMe Portal",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Add BUKKU Integration",
                      "text": "In FeedMe Portal, go to **Integration → Add Integration**, select **Bukku**, and paste your **Subdomain** and **Token**."
                    },
                    {
                      "title": "Choose Grouping Method",
                      "text": "Select your preferred grouping:\n\n- **Group by Day** — Daily totals\n- **Group by Invoice** — Per-receipt detail\n- **Group by Day and Item** — Item-level daily breakdown\n- **Group by Day and Separate Payment** — Creates a separate receipt for every individual payment"
                    },
                    {
                      "title": "Configure MyInvois Settings",
                      "text": "Set the **MyInvois Action** based on your e-invoice setup:\n\n| Setting | When to Use |\n|---|---|\n| **External** | E-invoices are already submitted via FeedMe's intermediary — avoids double-submission in BUKKU. |\n| **Normal** | For consolidated invoices submitted through BUKKU. |\n| **Validate** | Direct BUKKU-led e-invoice validation. |",
                      "images": [
                        "img/bukku_myinvois.png"
                      ]
                    },
                    {
                      "title": "Map Account Codes",
                      "text": "Map your BUKKU account codes to FeedMe Items, Taxes, and Payments. Use the **\"+\"** icon to add missing payment methods (e.g., FoodPanda, Credit).",
                      "images": [
                        "img/bukku_mapping.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 4 — Upload & Verify",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Upload Data",
                      "text": "Go to the **Preview** page, select the date, and click **Upload** to sync data directly to BUKKU.",
                      "images": [
                        "img/bukku_upload.png"
                      ]
                    },
                    {
                      "title": "Check Status",
                      "text": "A notification will appear in the top right of FeedMe Portal — check the **notification bell** for **\"Upload Status\"** to confirm success. Then verify records in the BUKKU dashboard."
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "xero-integration",
          "title": "Xero Accounting Integration (API)",
          "description": "Automate daily sales and refund sync from FeedMe to Xero — with OAuth connection, auto-sync, and Stop & Retry logic.",
          "tags": [
            "integration",
            "accounting",
            "xero",
            "api",
            "auto-sync"
          ],
          "sections": [
            {
              "title": "Overview",
              "text": "Automate daily sales, refunds, and payment reconciliation from FeedMe POS to **Xero** through a direct API connection. Includes a specialized **Stop & Retry** rule for data integrity.\n\n> **📌 Key Info**\n>\n> - **Integration Type:** API (automatic sync)\n> - **Data Capture:** 12:00 AM – 11:59 PM daily.\n> - **Auto-Sync:** Supports scheduled daily uploads."
            },
            {
              "title": "Step 1 — Connect & Authorize",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Connect to Xero",
                      "text": "In FeedMe Portal, go to **Integration → Add Integration → Xero** and click the **\"Connect\"** button. You'll be redirected to Xero's authorization page."
                    },
                    {
                      "title": "Authorize Access",
                      "text": "Select your **Xero Organization** and click **\"Allow Access\"**. Once connected, the button will change from \"Connect\" to **\"Disconnect\"**.",
                      "images": [
                        "img/xero_connect.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 2 — General Profile",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Select Location & Contact",
                      "text": "Choose your restaurant **Location** and map the **Contact Name** — this must match an existing AR Customer in Xero."
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 3 — Configuration",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Configure Toggles",
                      "text": "| Toggle | ON | OFF |\n|---|---|---|\n| **Discount as Item** | Discounts appear as a separate line item | Discounts reduce the unit price of items |\n| **Combine Refund** | 2 invoices per day (Sales + Refunds) | 1 invoice for nett sales |",
                      "images": [
                        "img/xero_toggles.png"
                      ]
                    },
                    {
                      "title": "Choose Grouping Method",
                      "text": "- **Group by Day** — Daily totals\n- **Group by Invoice** — Per-receipt detail\n- **Group by Invoice Item** — Tracks individual product statuses"
                    },
                    {
                      "title": "Map Chart of Accounts",
                      "text": "Map GL codes for **Items** (Sales, Service Charge), **Payments**, and **Taxes** to your Xero Chart of Accounts."
                    }
                  ]
                }
              ]
            },
            {
              "title": "Step 4 — Auto-Sync Setup",
              "phases": [
                {
                  "steps": [
                    {
                      "title": "Enable Auto Upload",
                      "text": "Enable automated daily sync with the recommended settings:\n\n- **Upload Time:** 12:30 AM (recommended)\n- **Delay Day:** 1 day (recommended) — syncs yesterday's data",
                      "images": [
                        "img/xero_auto_upload.png"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "text": "! **⚠️ Stop & Retry Rule**\n!\n! The system will **NOT sync** if it detects a **\"Draft Bill\"** (open/unsettled order) in Xero for the target date. This prevents duplicate or conflicting data.\n!\n! - It will automatically **retry** on subsequent days until the bill is closed.\n! - Once the bill is settled, it will **sync all pending days at once**.\n! - **Best Practice:** Ensure all POS orders are closed/settled before the scheduled upload time."
            }
          ]
        }
      ]
    },
    {
      "id": "troubleshooting",
      "section": "troubleshooting",
      "name": "Troubleshooting",
      "icon": "🔧",
      "color": "#F59E0B",
      "bgColor": "#FFF6EB",
      "description": "Common issues, error solutions, and step-by-step fix guides.",
      "articles": [
        {
          "id": "printer-troubleshooting",
          "title": "Printer Troubleshooting Guide",
          "description": "Printer not printing? Find the error message you see on the POS (Connection timed out, No route to host, Connection refused) and follow the steps to fix it and reprint.",
          "tags": [
            "printer",
            "not printing",
            "connection timed out",
            "no route to host",
            "connection refused",
            "IP conflict",
            "IP address",
            "LAN",
            "reprint",
            "kitchen printer"
          ],
          "icon": "🖨️",
          "color": "#EF4444",
          "intro": "**🖨️ Printer not working?** Read the red error message on the POS (or tap the **FeedMe Robot** to see it again). Open the box below that matches it and follow the steps in order.\n\nFirst check the basics: the printer is **switched on**, has **paper**, and the **cover is closed** with no paper stuck inside.\n\n> The screenshots are from **FeedMe POS V7**.",
          "sections": [
            {
              "style": "accordion",
              "title": "Connection Timed Out / No Route to Host",
              "subtitle": "The printer cannot reach the network: usually the LAN cable or the router",
              "icon": "⏱️",
              "tone": "red",
              "errors": [
                "SocketException: Connection timed out, host: 192.168.0.212, port: 9100",
                "SocketException: No route to host, address = 192.168.0.212"
              ],
              "causes": [
                "Loose or faulty **LAN cable**",
                "The **router / switch** is down or not responding",
                "The printer's **LAN port** is not active"
              ],
              "images": [
                "img/printer-troubleshooting/pt-01-error-timed-out.webp",
                "img/printer-troubleshooting/pt-02-error-no-route.webp"
              ],
              "phases": [
                {
                  "label": "Phase 1",
                  "title": "Check the Printer and the Network",
                  "steps": [
                    {
                      "title": "Restart the printer and the router / switch",
                      "text": "Switch both off, wait **10 seconds**, then switch them on again."
                    },
                    {
                      "title": "Unplug the LAN cable and plug it back in",
                      "text": "Unplug the LAN cable at **both ends** (printer and router / switch), then plug it back in firmly."
                    },
                    {
                      "title": "Check the LAN port lights on the printer",
                      "text": "The lights next to the cable should be **ON and blinking**. If they stay off, try another LAN cable or another port on the router / switch.",
                      "images": [
                        "img/printer-troubleshooting/pt-03-lan-lights.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Phase 2",
                  "title": "Reprint the Order",
                  "steps": [
                    {
                      "title": "Tap the FeedMe Robot",
                      "text": "On the POS, tap the **FeedMe Robot** at the bottom right. A red number on it means there is a notification.",
                      "images": [
                        "img/printer-troubleshooting/pt-04-robot.webp"
                      ]
                    },
                    {
                      "title": "Tap the error notification to reprint",
                      "text": "Tap the **Printer … failure** notification. The POS sends the order to the printer again.\n\nNo error notification? Reprint it by hand with the steps below.",
                      "images": [
                        "img/printer-troubleshooting/pt-05-notification.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Alt",
                  "title": "Reprint by Hand (if the Robot Has No Error)",
                  "restart": true,
                  "steps": [
                    {
                      "title": "Open the order and tap the item's quantity",
                      "text": "Go to the **Order Table** and open the table's order. Tap the **quantity** in front of the item you want to print again.",
                      "images": [
                        "img/printer-troubleshooting/pt-06-order-table.webp"
                      ]
                    },
                    {
                      "title": "Tap Send to reprint",
                      "text": "The item is now selected. Tap **Send** to send it to the printer again.",
                      "images": [
                        "img/printer-troubleshooting/pt-07-send.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Connection Refused (IP Conflict)",
              "subtitle": "Another device is using the printer's IP address: give the printer a new IP",
              "icon": "🚫",
              "tone": "amber",
              "errors": [
                "SocketException: Connection refused, address = 192.168.0.220, port = 63521"
              ],
              "causesTitle": "Why This Happens",
              "causes": [
                "The printer was **switched off**, and the router gave its IP address to another device. Example: the printer used `192.168.0.150`. While it was off, another device got `192.168.0.150`. When the printer is switched on again, two devices share the same IP.",
                "A **new device** on the network was set to the same IP. Example: a new **CCTV** set to `192.168.0.150`."
              ],
              "images": [
                "img/printer-troubleshooting/pt-10-error-refused.webp"
              ],
              "phases": [
                {
                  "label": "Phase 1",
                  "title": "Connect the Printer to the POS with USB",
                  "steps": [
                    {
                      "title": "Bring the problem printer to the POS",
                      "text": "Connect it to the POS with a **USB** cable.\n\n- You can borrow the cashier printer's USB cable for a while: unplug it from the cashier printer."
                    },
                    {
                      "title": "Tap the menu button (bottom left)",
                      "text": "Tap the **menu button** (9 dots) at the bottom-left corner.",
                      "images": [
                        "img/printer-troubleshooting/pt-11-nav-button.webp"
                      ]
                    },
                    {
                      "title": "Tap Setting",
                      "text": "Tap **Setting**.",
                      "images": [
                        "img/printer-troubleshooting/pt-12-setting.webp"
                      ]
                    },
                    {
                      "title": "Tap Operation",
                      "text": "At the bottom of the screen, tap **Operation**.",
                      "images": [
                        "img/printer-troubleshooting/pt-13-operation.webp"
                      ]
                    },
                    {
                      "title": "Tap Printer",
                      "text": "Tap **Printer**.",
                      "images": [
                        "img/printer-troubleshooting/pt-14-printer.webp"
                      ]
                    },
                    {
                      "title": "Select the problem printer",
                      "text": "Tap the printer that shows the error, e.g. **Kitchen**.",
                      "images": [
                        "img/printer-troubleshooting/pt-15-select-printer.webp"
                      ]
                    },
                    {
                      "title": "Tap Search Connection",
                      "text": "Under **Connection**, tap **Search Connection**.",
                      "images": [
                        "img/printer-troubleshooting/pt-16-search-connection.webp"
                      ]
                    },
                    {
                      "title": "Select POS-80C or POS80, then tap Connect",
                      "text": "On the **Driver** tab, select **POS-80C** or **POS80**, then tap **Connect**.",
                      "images": [
                        "img/printer-troubleshooting/pt-17-driver-pos80c.webp"
                      ]
                    },
                    {
                      "title": "Tap Test print",
                      "text": "Tap **Test print** (top right). The printer prints a test page: it is now connected by **USB**.",
                      "images": [
                        "img/printer-troubleshooting/pt-18-test-print-usb.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Phase 2",
                  "title": "Set a New IP Address for the Printer",
                  "steps": [
                    {
                      "title": "Scroll down and tap Set",
                      "text": "Scroll down to **Advance**. Next to **Custom IP address**, tap **Set**.",
                      "images": [
                        "img/printer-troubleshooting/pt-19-custom-ip-set.webp"
                      ]
                    },
                    {
                      "title": "Enter a new IP address and tap Save",
                      "text": "We recommend the **old printer IP + 10**:\n\n- `192.168.1.150` → `192.168.1.160`\n- `192.168.0.200` → `192.168.0.210`\n\nThen tap **Save**.",
                      "note": "**IP rules:**\n- Keep the first three parts the same (e.g. `192.168.1`). You can check them in **Operation → Socket server IP**.\n- Change **only the last number**.\n- Do not go above `.225`.\n- Make sure no other device uses the new IP.",
                      "images": [
                        "img/printer-troubleshooting/pt-20-new-ip-dialog.webp"
                      ]
                    },
                    {
                      "title": "Scroll up and tap Search Connection again",
                      "text": "Scroll back up to **Connection** and tap **Search Connection**.",
                      "images": [
                        "img/printer-troubleshooting/pt-21-search-again.webp"
                      ]
                    }
                  ]
                },
                {
                  "label": "Phase 3",
                  "title": "Put the Printer Back on the Network",
                  "steps": [
                    {
                      "title": "Bring the printer back to its place",
                      "text": "a. Switch the printer **on**.\nb. Plug in the **LAN cable** firmly.\nc. Check that the LAN port lights are **ON and blinking**.\n\nBorrowed the cashier printer's USB cable? Plug it back into the cashier printer.",
                      "images": [
                        "img/printer-troubleshooting/pt-22-lan-reconnect.webp"
                      ]
                    },
                    {
                      "title": "Connect using the new IP",
                      "text": "In the **Printer connection** window (tap **Search Connection** if it is closed):\n\na. Tap the **IP** tab.\nb. Tap **Custom**.\nc. Enter the **new IP** you set in Phase 2.\nd. Tap **Save**, then **Connect**.",
                      "images": [
                        "img/printer-troubleshooting/pt-23-ip-custom.webp"
                      ]
                    },
                    {
                      "title": "Tap Test print",
                      "text": "Tap **Test print**. **Connection** now shows **(IP)** with the new address, and the printer prints a test page.\n\nSame error again? Repeat the steps and try a different new IP.",
                      "images": [
                        "img/printer-troubleshooting/pt-24-test-print-ip.webp"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "style": "accordion",
              "title": "Still Not Printing?",
              "subtitle": "Send MIPOS a photo of the error",
              "icon": "💬",
              "tone": "gray",
              "text": "[WhatsApp MIPOS](https://wa.me/60108317630?text=Hi%20MIPOS%2C%20my%20printer%20is%20not%20printing%20%28from%20FeedMe%20Wiki%29.) at **010-831 7630** and send:\n\n- a photo of the **error message**\n- which printer it is (e.g. **Kitchen**, **Cashier**)\n- the steps you have already tried"
            }
          ]
        }
      ]
    }
  ]
};
