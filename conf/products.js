import heroFarm from "../src/assets/hero-coconut-farm.jpg";
import cocoPeatImg from "../src/assets/peat.png";
import cocoChipsImg from "../src/assets/coco-chips.jpg";
import cocoFibreImg from "../src/assets/fibre.png";
import block5kg from "../src/assets/block-5kg.png";
import block650 from "../src/assets/block-650g.png";

export const productCategories = [
  {
    categoryKey: "coco-peat",
    categoryName: "Coco Peat",
    cardDescription:
      "Compressed blocks and grow bags of processed coconut pith with exceptional water retention. Available washed, unwashed, and buffered.",
    cardImage: cocoPeatImg,
    breadcrumb: "Products",
    subtitle:
      "Premium compressed coco peat in blocks and grow bags — washed, unwashed, and buffered.",
    heroImage: heroFarm,
    overviewTitle: "Overview",
    overview:
      "Coco peat is the spongy material found between the fibres of the coconut husk. When processed and compressed, it becomes an excellent growing medium with outstanding water retention and aeration properties. We offer coco peat in multiple formats to suit commercial greenhouse operations, nurseries, and home gardening.",
    overviewImage: cocoPeatImg,
    subProductsTitle: "Sub Products",
    subProductsSubtitle:
      "Select a format below to explore more options with full specifications.",
    ctaTitle: "Interested in Coco Peat?",
    ctaDescription:
      "Get in touch with our export team for pricing, samples, and custom specifications.",
    subProducts: [
      {
        id: "blocks",
        subProductName: "5 kg Blocks",
        tagline:
          "Compressed coco peat blocks — expand to 60–70 L of ready-to-use growing medium.",
        image: block5kg,
        types: [
          {
            typeName: "Washed",
            tags: [
              "Buffered cocopeat blocks can be delivered as per customer requirements",
            ],
            description:
              "We wash the coco pith multiple times to remove excess salts and bring EC to safe levels for suitable purpose. Given below are the standard specs of our cocopeat blocks.",
                specs: [
               { label: "Block Weight", value: "4.5 kg - 5 kg" },
               {label:"Size (cm)", value:"30 × 30 × 11 cm"},
               { label: "Moisture Content", value: "< 20%" },
               { label: "Yield (per kg)", value: "> 16" },
              { label: "EC", value: "< 0.6 mS/cm" },
              { label: "pH Range", value: "5.5 - 7" },
              { label: "Packaging", value: "loose stuffing, palletised, bundled" },
            ],
          },
          {
            typeName: "Unwashed",
            description:
              "Natural EC levels preserved — a cost-effective option for growing medium, it Retains the full water-holding capacity of raw coco pith with no additional processing.",
            specs: [
              { label: "Block Weight", value: "5 kg ±  5%" },
              { label: "Moisture Content", value: "< 20%" },
              {label:"Size (cm)", value:"30 × 30 × 11 cm"},
              { label: "Packaging", value: "loose stuffing, palletised, bundled" },
            ],
          },
        ],
      },
      {
        id: "growbags",
        subProductName: "Grow Bags",
        tagline:
          "Pre-filled UV-stable bags ready for immediate planting — tomatoes, peppers, cucumbers & more.",
        image: cocoPeatImg,
        types: [
          {
            typeName: "Washed",
            description:
              "UV-stabilised polyethylene bags filled with multiple times washed cocopeat which can be used without pre-flushing. We provide multiple slab sized grow bags inorder to make greenary enviroinment in large scales.",
            specs: [
              { label: "EC", value: "< 0.6 mS/cm" },
              { label: "pH Range", value: "5.5 – 7" },
              { label: "Slab Size", value: "120 × 15 × 10 cm, 120 x 18 x 10 cm, 120 x 20 x 10 cm" },
              {label:"Slab packing", value:"LDPE BAGS"},
              {label:"Moisture",value:"< 20"},
              {label:"Product ratio",value:"70:30, 60:40, Customised"},
              { label: "Product Packing", value: "Pallete packing" },
            ],
          },
          {
            typeName: "Unwashed",
            description:
              "Unwashed cocopeat grow bags are provided economically with natural EC without any processing for large commercial operations. It is available in multiple sizes and can be customised as per the customer needs.",
            specs: [
              { label: "Slab Size", value: "120 × 15 × 10 cm, 120 x 18 x 10 cm, 120 x 20 x 10 cm" },
              {label:"Slab packing", value:"LDPE BAGS"},
              {label:"Moisture",value:"< 20"},
              {label:"Product ratio",value:"70:30, 60:40, Customised"},
              { label: "Product Packing", value: "Pallete packing" },
            ],
          },
        ],
      },
       {
        id: "650grams",
        subProductName: "650 Grams",
        tagline:
          "Pre-filled UV-stable bags ready for immediate planting — tomatoes, peppers, cucumbers & more.",
        image: block650,
        types: [
          {
            typeName: "Washed",
            description:
              "These blocks have been repeatedly washed from cocopeat to achieve lower electrical conductivity for appropriate uses. These blocks are perfect for export markets because they are compacted for handling in storage and transportation.",
            specs: [
              { label: "EC", value: "< 0.6 mS/cm" },
              { label: "pH Range", value: "5.5 – 7" },
              { label: "Standard Size", value: "100 × 20 × 12 cm" },
              { label: "Product Weight", value: "0.65 kg" },
              { label:"Product Size", value:"20 x 15 x 5 cm"},
              {label:"Moisture",value:"< 20%"},
              {label:"Yield (per block)",value:"> 11"},
              { label: "Packaging", value: "Pallete packing, Bundled" },
            ],
          },
          {
            typeName: "Unwashed",
            description:
              "650 grams cocopeat blocks are 100% natural, organic, biodegradable and eviroinmental friendly growing media made from hight quality coconut husk. These blocks are compressed into contact form for EC storage handling and transpostation, making them ideal for export markets.",
            specs: [
              { label: "Standard Size", value: "100 × 20 × 12 cm" },
              { label: "Product Weight", value: "0.65 kg" },
              { label:"Product Size", value:"20 x 15 x 5 cm"},
              {label:"Moisture",value:"< 20%"},
              {label:"Yield (per block)",value:"> 11"},
              { label: "Packaging", value: "Pallete packing, Bundled" },
            ],
          },
        ],
      },
    ],
  },
  {
    categoryKey: "fibres",
    categoryName: "Coco Fibres",
    cardDescription:
      "Long, durable natural fibres extracted from mature coconut husks. Used for soil amendment, erosion control, and growing media blending.",
    cardImage: cocoFibreImg,
    breadcrumb: "Products",
    subtitle: "Long, durable natural fibres extracted from mature coconut husks.",
    heroImage: heroFarm,
    overviewTitle: "Overview",
    overview:
    "Mature coconut husks are used to extract our coco fibers using a mechanical and natural retting method. These robust, flexible fibers are perfect for a variety of agricultural and industrial applications since they are inherently resistant to rot, mold, and pests. To meet diverse needs, they come in a range of lengths and grades.",
      overviewImage: cocoFibreImg,
    ctaTitle: "Interested in Coco Fibres?",
    ctaDescription:
      "Get in touch with our export team for pricing, samples, and custom fibre grades.",
    specs: [
      { label: "Material", value: "100% Natural Coconut Fibre" },
      { label: "Fibre Length", value: "5cm – 25cm" },
      {label:"Impurity & Dust", value:"Average 3%"},
      { label: "Moisture Content", value: "Max 18%" },
      { label: "Size", value: "Bales (120kg)" },
      {label:"Packing", value:"Red, Green, Black color plastic bands with different qualities"}
    ],
  },
  {
    categoryKey: "coco-chips",
    categoryName: "Coco Chips",
    cardDescription:
      "Cut coconut husk pieces providing excellent aeration and drainage. Available in multiple size grades, washed and unwashed.",
    cardImage: cocoChipsImg,
    breadcrumb: "Products",
    subtitle:
      "Cut coconut husk pieces in multiple sizes — washed and unwashed variants.",
    heroImage: heroFarm,
    overviewTitle: "Overview",
    overview:
      "Coco chips are an eco-friendly, natural, premium-quality growing medium produced from natural coconut husk. We cut the husk into uniform chip sizes, which are washed, dried, and compressed to meet international export standards. These chips are widely used in horticulture and agriculture as a sustainable alternative to traditional soil and bark-based media. They provide excellent aeration and drainage while retaining adequate moisture, making them ideal for plants that require a structured growing medium.",
    overviewImage: cocoChipsImg,
    subProductsTitle: "Sub Products",
    subProductsSubtitle:
      "Select a size grade below to compare washed and unwashed options.",
    ctaTitle: "Interested in Coco Chips?",
    ctaDescription:
      "Contact our team for size-grade availability, samples, and export pricing.",
   
  },
];

export const productsByCategoryKey = Object.fromEntries(
  productCategories.map((category) => [category.categoryKey, category])
);


