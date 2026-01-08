import { Product } from "@shared/schema";
import img1 from "@assets/mushroom-1.png";
import img2 from "@assets/mushroom-2.png";
import img3 from "@assets/mushroom-3.png";
import img4 from "@assets/mushroom-4.png";
import img5 from "@assets/mushroom-5.png";
import img6 from "@assets/mushroom-6.png";

export const mockProducts: Product[] = [
    {
        id: 1,
        name: "Oyster Mushrooms",
        description: "Fresh, organic Oyster mushrooms grown with care. Perfect for stir-fries and soups.",
        price: "₹400 / kg",
        imageUrl: img1,
    },
    {
        id: 2,
        name: "Button Mushrooms",
        description: "Classic white button mushrooms. Versatile and delicious in any dish.",
        price: "₹350 / kg",
        imageUrl: img2,
    },
    {
        id: 3,
        name: "Shiitake Mushrooms",
        description: "Rich, savory Shiitake mushrooms. Excellent for adding depth to your meals.",
        price: "₹800 / kg",
        imageUrl: img3,
    },
    {
        id: 4,
        name: "Portobello Mushrooms",
        description: "Large, meaty Portobello mushrooms. Great as a meat substitute or grilled.",
        price: "₹500 / kg",
        imageUrl: img4,
    },
    {
        id: 5,
        name: "Lion's Mane",
        description: "Unique texture and seafood-like flavor. Known for cognitive benefits.",
        price: "₹1200 / kg",
        imageUrl: img5,
    },
    {
        id: 6,
        name: "Enoki Mushrooms",
        description: "Delicate, straw-like mushrooms with a mild flavor, perfect for soups and salads.",
        price: "₹600 / kg",
        imageUrl: img6,
    }
];
