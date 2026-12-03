/**
 * Tasty Bakes — Portfolio & Menu Data
 *
 * HOW TO SWAP IN NEW PHOTOS:
 * 1. Drop the owner's photos into the `img/` folder (e.g., `img/cakes/birthday-1.jpg`).
 * 2. Update the `image` path (relative to the project root, without a leading slash)
 *    and the `title`, `occasion`, and `description` below.
 * 3. Every gallery page and the homepage showcase update automatically!
 */

window.TASTY_BAKES_DATA = {
  categories: {
    cakes: {
      id: "cakes",
      name: "Custom Cakes",
      shortName: "Cakes",
      page: "Pages/Gallery/cakes.html",
      cover: "img/cakes.png",
      tagline: "Tiered, drip, and bespoke buttercream celebration cakes crafted to match your theme.",
      intro:
        "From milestone birthdays and bridal showers to intimate family celebrations, every cake is baked fresh from scratch and finished by hand in Brampton.",
    },
    cupcakes: {
      id: "cupcakes",
      name: "Artisan Cupcakes",
      shortName: "Cupcakes",
      page: "Pages/Gallery/cupcakes.html",
      cover: "img/cupcakes.png",
      tagline: "Hand-piped buttercream swirls, floral bouquets, and custom-topped cupcake boxes.",
      intro:
        "Soft, moist sponges paired with silky buttercream, custom fondant toppers, and delicate edible accents — ideal for gifting, showers, and dessert tables.",
    },
    cookies: {
      id: "cookies",
      name: "Decorated Cookies",
      shortName: "Cookies",
      page: "Pages/Gallery/cookies.html",
      cover: "img/cookies.png",
      tagline: "Hand-decorated royal icing and embossed sugar cookies for every occasion.",
      intro:
        "Crisp-edged, tender vanilla sugar cookies finished with hand-piped royal icing, embossed patterns, and custom colour palettes for Eid, weddings, and celebrations.",
    },
    more: {
      id: "more",
      name: "Specialty Treats",
      shortName: "More",
      page: "Pages/Gallery/more.html",
      cover: "img/more.png",
      tagline: "Chocolate truffle bombs, luxury stuffed dates, and seasonal gift boxes.",
      intro:
        "Beyond cakes and cupcakes — discover indulgent chocolate hazelnut truffle spheres, chocolate-dipped Medjool date boxes, and bespoke seasonal treat assortments.",
    },
  },

  /**
   * Gallery Items
   * Replace the placeholder `img/*.png` paths below with the owner's full photo collection.
   * `featured: true` items also appear in the filterable showcase on the homepage.
   */
  items: [
    // --- CAKES ---
    {
      id: "cake-chocolate-drip",
      category: "cakes",
      title: "Chocolate Ganache & Gold Leaf Drip Cake",
      occasion: "Birthdays & Milestones",
      flavour: "Rich Chocolate Fudge",
      description:
        "Velvety cocoa buttercream finished with glossy dark chocolate drips, piped swirls, chocolate pearls, and delicate edible gold leaf.",
      image: "img/cakes.png",
      featured: true,
    },
    {
      id: "cake-signature-celebration",
      category: "cakes",
      title: "Custom Buttercream Celebration Cake",
      occasion: "Custom Order",
      flavour: "Vanilla Bean & Berry",
      description:
        "Tailored to your colour palette, serving count, and flavour pairing — crafted fresh to order for unforgettable gatherings.",
      image: "img/cakes.png",
      featured: false,
    },
    {
      id: "cake-tiered-floral",
      category: "cakes",
      title: "Tiered Occasion & Bridal Cake",
      occasion: "Weddings & Showers",
      flavour: "Pistachio Rosewater",
      description:
        "Multi-tier custom cake design with refined buttercream textures, botanical florals, and bespoke lettering or toppers.",
      image: "img/cakes.png",
      featured: false,
    },
    {
      id: "cake-themed-bespoke",
      category: "cakes",
      title: "Themed Custom Cake Creation",
      occasion: "Special Events",
      flavour: "Cookies & Cream",
      description:
        "Bring your inspiration photo or theme idea and we'll bring it to life with custom colours, accents, and flavours.",
      image: "img/cakes.png",
      featured: false,
    },

    // --- CUPCAKES ---
    {
      id: "cupcakes-gold-botanical",
      category: "cupcakes",
      title: "Gold-Accented Pastel Celebration Cupcakes",
      occasion: "Showers & Parties",
      flavour: "Vanilla Bean",
      description:
        "Hand-swirled pastel buttercream rosettes paired with embossed gold-detail fondant medallions and delicate sprinkles.",
      image: "img/cupcakes.png",
      featured: true,
    },
    {
      id: "cupcakes-floral-box",
      category: "cupcakes",
      title: "Buttercream Bouquet Cupcake Box",
      occasion: "Gifting & Birthdays",
      flavour: "Lemon Raspberry",
      description:
        "Custom dozen or half-dozen cupcake boxes piped in soft seasonal hues with your choice of cake sponge and filling.",
      image: "img/cupcakes.png",
      featured: false,
    },
    {
      id: "cupcakes-chocolate-indulgence",
      category: "cupcakes",
      title: "Gourmet Chocolate Ganache Cupcakes",
      occasion: "Events & Corporate",
      flavour: "Chocolate Hazelnut",
      description:
        "Deep cocoa cupcakes crowned with silky chocolate frosting and crisp pearl finishes, boxed ready for serving.",
      image: "img/cupcakes.png",
      featured: false,
    },
    {
      id: "cupcakes-custom-medallion",
      category: "cupcakes",
      title: "Custom Topper Cupcake Assortment",
      occasion: "Eid & Milestones",
      flavour: "Red Velvet",
      description:
        "Personalized embossed toppers, monograms, or event colours tailored to complement your cake or dessert table.",
      image: "img/cupcakes.png",
      featured: false,
    },

    // --- COOKIES ---
    {
      id: "cookies-eid-royal-blue",
      category: "cookies",
      title: "Royal Blue & Silver Eid Mubarak Cookie Set",
      occasion: "Eid & Celebrations",
      flavour: "Vanilla Bean Shortbread",
      description:
        "Hand-decorated royal blue lantern, dallah, marbled botanical, and silver-lettered Eid Mubarak cookies presented in a keepsake gift box.",
      image: "img/test2.jpg",
      featured: true,
    },
    {
      id: "cookies-blush-mandala",
      category: "cookies",
      title: "Blush Pink Embossed Celebration Cookies",
      occasion: "Eid & Gifting",
      flavour: "Almond Vanilla Sugar Cookie",
      description:
        "Soft blush-pink embossed mandala and lantern cookies dusted with subtle metallic accents for elegant seasonal gifting.",
      image: "img/cookies.png",
      featured: true,
    },
    {
      id: "cookies-bridal-custom",
      category: "cookies",
      title: "Custom Monogram & Shower Cookie Favours",
      occasion: "Weddings & Showers",
      flavour: "Vanilla Bean Shortbread",
      description:
        "Individually bagged or boxed decorated cookies customized with names, dates, and colours for guest favours.",
      image: "img/test2.jpg",
      featured: false,
    },
    {
      id: "cookies-seasonal-box",
      category: "cookies",
      title: "Curated Holiday & Theme Cookie Box",
      occasion: "Seasonal & Birthdays",
      flavour: "Lemon Vanilla Shortbread",
      description:
        "Bespoke cookie sets tailored to birthdays, baby showers, holidays, and corporate appreciation gifts.",
      image: "img/cookies.png",
      featured: false,
    },

    // --- MORE / SPECIALTY TREATS ---
    {
      id: "more-giant-ferrero",
      category: "more",
      title: "Giant Ferrero Rocher Chocolate Hazelnut Truffle",
      occasion: "Signature Specialty",
      flavour: "Chocolate Hazelnut",
      description:
        "An indulgent oversized dark-chocolate shell packed with rich hazelnut brownie truffle filling and roasted hazelnuts, wrapped in signature gold foil.",
      image: "img/test.jpg",
      featured: true,
    },
    {
      id: "more-stuffed-dates",
      category: "more",
      title: "Luxury Chocolate-Dipped Stuffed Dates Box",
      occasion: "Ramadan, Eid & Gifting",
      flavour: "Assorted Chocolate & Rose",
      description:
        "Plump Medjool dates hand-dipped in ruby, milk, and dark chocolate, finished with rose petals, toasted sesame, crushed nuts, and ribbons.",
      image: "img/more.png",
      featured: true,
    },
    {
      id: "more-gift-hamper",
      category: "more",
      title: "Custom Celebration Treat Box",
      occasion: "Gifting & Events",
      flavour: "Custom Assortment",
      description:
        "Mix-and-match gift boxes combining signature chocolate treats, decorated cookies, and bite-sized desserts for effortless hosting.",
      image: "img/test.jpg",
      featured: false,
    },
    {
      id: "more-seasonal-specials",
      category: "more",
      title: "Seasonal Artisan Confection Box",
      occasion: "Holidays & Milestones",
      flavour: "Assorted Gourmet",
      description:
        "Limited-edition seasonal assortments crafted fresh in small batches — inquire early to reserve your holiday box.",
      image: "img/more.png",
      featured: false,
    },
  ],

  flavours: {
    cakes: [
      {
        name: "Rich Chocolate Fudge",
        note: "Moist dark cocoa sponge with whipped chocolate ganache",
      },
      {
        name: "Chocolate Hazelnut (Ferrero Style)",
        note: "Cocoa layers, roasted hazelnut crunch & Nutella cream",
      },
      {
        name: "Classic Vanilla Bean",
        note: "Madagascar vanilla sponge with silky Swiss meringue buttercream",
      },
      {
        name: "Red Velvet Cream Cheese",
        note: "Velvety crimson sponge layered with tangy cream cheese frosting",
      },
      {
        name: "Pistachio Rosewater",
        note: "Fragrant ground pistachio cake with delicate rose buttercream",
      },
    ],
    fillings: [
      {
        name: "Fresh Berry Compote & Mascarpone",
        note: "Bright strawberry or raspberry preserve with light cream",
      },
      {
        name: "Salted Caramel & Biscoff",
        note: "House caramel drizzle with spiced cookie buttercream",
      },
      {
        name: "Lemon Curd & Whipped Cream",
        note: "Zesty citrus curd balanced with light vanilla buttercream",
      },
      {
        name: "Cookies & Cream",
        note: "Crushed dark chocolate cookies folded into sweet cream",
      },
      {
        name: "Custom Pairing on Request",
        note: "Have a favourite flavour? Let us know in your inquiry!",
      },
    ],
  },
};
