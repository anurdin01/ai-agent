export const seedPrompts = [
    {
        "id": "a101c3f9-a388-47c5-bd02-58f73142055e",
        "icon": "Camera",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Professional Product Photography",
        "label": "Product Shoot",
        "slug": "professional-product-photography",
        "params": [
            { "name": "product_image", "label": "Product Image", "type": "file", "max_upload": 1 },
            { "name": "setting", "label": "Setting", "type": "string", "hint": "e.g., marble table, wooden desk" },
            { "name": "lighting", "label": "Lighting Style", "type": "string", "hint": "e.g., soft studio, natural sunlight" },
            { "name": "props", "label": "Nearby Props", "type": "string", "hint": "e.g., coffee beans, dried flowers" }
        ],
        "prompt": "Create a professional product photograph of the uploaded product. Place it on a {setting} with {lighting} lighting. Arrange {props} tastefully around the subject.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a462-45c3-8b5b-1ccf7898b24d",
        "icon": "Wand2",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Artistic Style Transfer",
        "label": "Style Transfer",
        "slug": "artistic-style-transfer",
        "params": [
            { "name": "source_image", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "art_style", "label": "Art Style", "type": "string", "hint": "e.g., Van Gogh, Cyberpunk, Watercolor" },
            { "name": "strength", "label": "Effect Strength", "type": "number", "hint": "1-100" }
        ],
        "prompt": "Transform this image into the style of {art_style}. precise details, artistic masterpiece, strength level {strength}%.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a516-48b7-b76f-dc4646c1c3e5",
        "icon": "Sofa",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Interior Design Restyling",
        "label": "Room Redesign",
        "slug": "interior-design-restyling",
        "params": [
            { "name": "room_image", "label": "Room Photo", "type": "file", "max_upload": 1 },
            { "name": "style", "label": "Design Style", "type": "string", "hint": "e.g., Modern minimalist, Scandinavian, Industrial" },
            { "name": "color_palette", "label": "Color Palette", "type": "string", "hint": "e.g., Warm neutrals, Cool blues" }
        ],
        "prompt": "Redesign this room interior in a {style} style using a {color_palette} color palette. Keep the structural elements but update furniture and decor.",
        "visibility": true,
        "isFree": false,
        "tier": "pro"
    },
    {
        "id": "a101c3f9-a5e2-4cf4-9b73-1065accf8866",
        "icon": "UserSquare",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Professional Headshot Generator",
        "label": "AI Headshot",
        "slug": "professional-headshot-generator",
        "params": [
            { "name": "selfie", "label": "Upload Selfie", "type": "file", "max_upload": 1 },
            { "name": "attire", "label": "Clothing", "type": "string", "hint": "e.g., Navy blue suit, Casual business" },
            { "name": "background", "label": "Background", "type": "string", "hint": "e.g., Office blur, Solid grey" }
        ],
        "prompt": "Generate a professional LinkedIn headshot based on the uploaded person. They should be wearing {attire} with a {background} background. High quality, 8k, photorealistic.",
        "visibility": true,
        "isFree": false,
        "tier": "premium"
    },
    {
        "id": "a101c3f9-a674-48c5-8e3f-a127f1eaca62",
        "icon": "Mountain",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Landscape Enhancer",
        "label": "Epic Landscape",
        "slug": "landscape-enhancer",
        "params": [
            { "name": "landscape_img", "label": "Landscape Photo", "type": "file", "max_upload": 1 },
            { "name": "season", "label": "Season", "type": "string", "hint": "e.g., Winter, Golden Autumn" },
            { "name": "time_of_day", "label": "Time of Day", "type": "string", "hint": "e.g., Golden hour, Starry night" },
            { "name": "weather", "label": "Weather", "type": "string", "hint": "e.g., Foggy, Rainy, Clear" }
        ],
        "prompt": "Enhance this landscape photo. Change the season to {season} and the time of day to {time_of_day} with {weather} weather. Cinematic lighting, photorealistic.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a6fa-4fde-85de-4440c0064953",
        "icon": "Shirt",
        "categoryId": "a101c3f9-a162-4896-af3f-8ae00a5e8d8e",
        "name": "Fashion Try-On",
        "label": "Virtual Try-On",
        "slug": "fashion-try-on",
        "params": [
            { "name": "model_image", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "garment_type", "label": "Garment Type", "type": "string", "hint": "e.g., Summer Dress, Leather Jacket" },
            { "name": "color", "label": "Color/Pattern", "type": "string", "hint": "e.g., Red floral, Black" },
            { "name": "material", "label": "Material", "type": "string", "hint": "e.g., Silk, Denim" }
        ],
        "prompt": "Visualize the person in the photo wearing a {color} {material} {garment_type}. Ensure realistic fabric texture and fit.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a7b0-483d-887f-6b39ab50a1bb",
        "icon": "Utensils",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Culinary Plating",
        "label": "Food Styling",
        "slug": "culinary-plating",
        "params": [
            { "name": "food_image", "label": "Food Photo", "type": "file", "max_upload": 1 },
            { "name": "plating_style", "label": "Plating Style", "type": "string", "hint": "e.g., Michelin star, Rustic farmhouse" },
            { "name": "garnish", "label": "Garnish", "type": "string", "hint": "e.g., Microgreens, Edible flowers" }
        ],
        "prompt": "Restyle this food dish with {plating_style} presentation. Add {garnish} as garnish. Professional food photography, macro lens.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a836-462d-8e4e-821bd78adb42",
        "icon": "Smile",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Avatar/Caricature Maker",
        "label": "Fun Avatar",
        "slug": "avatarcaricature-maker",
        "params": [
            { "name": "photo", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "style", "label": "Avatar Style", "type": "string", "hint": "e.g., Pixar 3D, Anime, Claymation" },
            { "name": "emotion", "label": "Expression", "type": "string", "hint": "e.g., Happy, Surprised, Cool" }
        ],
        "prompt": "Create a {style} character based on this photo. The character should have a {emotion} expression. High quality 3d render.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a8f1-40e1-b617-2b240ebe138d",
        "icon": "History",
        "categoryId": "a101c3f9-a1bc-4c57-bb39-f8e6f732be25",
        "name": "Old Photo Restoration",
        "label": "Restore Photo",
        "slug": "old-photo-restoration",
        "params": [
            { "name": "old_photo", "label": "Damaged Photo", "type": "file", "max_upload": 1 },
            { "name": "colorize", "label": "Colorize?", "type": "string", "hint": "Yes/No" }
        ],
        "prompt": "Restore this old damaged photograph. Remove scratches and tears. Sharpen details. {colorize} colorization.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c3f9-a97b-473d-8e90-94b7dc234221",
        "icon": "Swords",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Fantasy Background Creator",
        "label": "Fantasy Scene",
        "slug": "fantasy-background-creator",
        "params": [
            { "name": "subject", "label": "Subject", "type": "file", "max_upload": 1 },
            { "name": "fantasy_world", "label": "World Type", "type": "string", "hint": "e.g., Enchanted Forest, Alien Planet" },
            { "name": "elements", "label": "Magical Elements", "type": "string", "hint": "e.g., Glowing mushrooms, Floating islands" }
        ],
        "prompt": "Composite the subject into a {fantasy_world} environment containing {elements}. Epic fantasy digital art style.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0173-4ec0-8d05-cee1973e66f5",
        "icon": "Camera",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Professional Product Photography",
        "label": "Product Shoot",
        "slug": "professional-product-photography-1",
        "params": [
            { "name": "product_image", "label": "Product Image", "type": "file", "max_upload": 1 },
            { "name": "setting", "label": "Setting", "type": "string", "hint": "e.g., marble table, wooden desk" },
            { "name": "lighting", "label": "Lighting Style", "type": "string", "hint": "e.g., soft studio, natural sunlight" },
            { "name": "props", "label": "Nearby Props", "type": "string", "hint": "e.g., coffee beans, dried flowers" }
        ],
        "prompt": "Create a professional product photograph of the uploaded product. Place it on a {setting} with {lighting} lighting. Arrange {props} tastefully around the subject.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0676-40b5-b233-6fae74e2ff91",
        "icon": "Wand2",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Artistic Style Transfer",
        "label": "Style Transfer",
        "slug": "artistic-style-transfer-1",
        "params": [
            { "name": "source_image", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "art_style", "label": "Art Style", "type": "string", "hint": "e.g., Van Gogh, Cyberpunk, Watercolor" },
            { "name": "strength", "label": "Effect Strength", "type": "number", "hint": "1-100" }
        ],
        "prompt": "Transform this image into the style of {art_style}. precise details, artistic masterpiece, strength level {strength}%.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-076f-4e26-8992-6a048964c142",
        "icon": "Sofa",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Interior Design Restyling",
        "label": "Room Redesign",
        "slug": "interior-design-restyling-1",
        "params": [
            { "name": "room_image", "label": "Room Photo", "type": "file", "max_upload": 1 },
            { "name": "style", "label": "Design Style", "type": "string", "hint": "e.g., Modern minimalist, Scandinavian, Industrial" },
            { "name": "color_palette", "label": "Color Palette", "type": "string", "hint": "e.g., Warm neutrals, Cool blues" }
        ],
        "prompt": "Redesign this room interior in a {style} style using a {color_palette} color palette. Keep the structural elements but update furniture and decor.",
        "visibility": true,
        "isFree": false,
        "tier": "pro"
    },
    {
        "id": "a101c54a-08de-4ff4-9993-1b6e16cf3bb8",
        "icon": "UserSquare",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Professional Headshot Generator",
        "label": "AI Headshot",
        "slug": "professional-headshot-generator-1",
        "params": [
            { "name": "selfie", "label": "Upload Selfie", "type": "file", "max_upload": 1 },
            { "name": "attire", "label": "Clothing", "type": "string", "hint": "e.g., Navy blue suit, Casual business" },
            { "name": "background", "label": "Background", "type": "string", "hint": "e.g., Office blur, Solid grey" }
        ],
        "prompt": "Generate a professional LinkedIn headshot based on the uploaded person. They should be wearing {attire} with a {background} background. High quality, 8k, photorealistic.",
        "visibility": true,
        "isFree": false,
        "tier": "premium"
    },
    {
        "id": "a101c54a-09d5-4478-bc5c-1e396f7a7255",
        "icon": "Mountain",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Landscape Enhancer",
        "label": "Epic Landscape",
        "slug": "landscape-enhancer-1",
        "params": [
            { "name": "landscape_img", "label": "Landscape Photo", "type": "file", "max_upload": 1 },
            { "name": "season", "label": "Season", "type": "string", "hint": "e.g., Winter, Golden Autumn" },
            { "name": "time_of_day", "label": "Time of Day", "type": "string", "hint": "e.g., Golden hour, Starry night" },
            { "name": "weather", "label": "Weather", "type": "string", "hint": "e.g., Foggy, Rainy, Clear" }
        ],
        "prompt": "Enhance this landscape photo. Change the season to {season} and the time of day to {time_of_day} with {weather} weather. Cinematic lighting, photorealistic.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0aa7-4d3f-8c57-dac61cf9fd6b",
        "icon": "Shirt",
        "categoryId": "a101c3f9-a162-4896-af3f-8ae00a5e8d8e",
        "name": "Fashion Try-On",
        "label": "Virtual Try-On",
        "slug": "fashion-try-on-1",
        "params": [
            { "name": "model_image", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "garment_type", "label": "Garment Type", "type": "string", "hint": "e.g., Summer Dress, Leather Jacket" },
            { "name": "color", "label": "Color/Pattern", "type": "string", "hint": "e.g., Red floral, Black" },
            { "name": "material", "label": "Material", "type": "string", "hint": "e.g., Silk, Denim" }
        ],
        "prompt": "Visualize the person in the photo wearing a {color} {material} {garment_type}. Ensure realistic fabric texture and fit.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0b75-4552-8373-60702f6a2678",
        "icon": "Utensils",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Culinary Plating",
        "label": "Food Styling",
        "slug": "culinary-plating-1",
        "params": [
            { "name": "food_image", "label": "Food Photo", "type": "file", "max_upload": 1 },
            { "name": "plating_style", "label": "Plating Style", "type": "string", "hint": "e.g., Michelin star, Rustic farmhouse" },
            { "name": "garnish", "label": "Garnish", "type": "string", "hint": "e.g., Microgreens, Edible flowers" }
        ],
        "prompt": "Restyle this food dish with {plating_style} presentation. Add {garnish} as garnish. Professional food photography, macro lens.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0c88-40a9-b7dc-f5f8981b09bd",
        "icon": "Smile",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Avatar/Caricature Maker",
        "label": "Fun Avatar",
        "slug": "avatarcaricature-maker-1",
        "params": [
            { "name": "photo", "label": "Your Photo", "type": "file", "max_upload": 1 },
            { "name": "style", "label": "Avatar Style", "type": "string", "hint": "e.g., Pixar 3D, Anime, Claymation" },
            { "name": "emotion", "label": "Expression", "type": "string", "hint": "e.g., Happy, Surprised, Cool" }
        ],
        "prompt": "Create a {style} character based on this photo. The character should have a {emotion} expression. High quality 3d render.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0d4c-48a2-afab-0bf76d850ef3",
        "icon": "History",
        "categoryId": "a101c3f9-a1bc-4c57-bb39-f8e6f732be25",
        "name": "Old Photo Restoration",
        "label": "Restore Photo",
        "slug": "old-photo-restoration-1",
        "params": [
            { "name": "old_photo", "label": "Damaged Photo", "type": "file", "max_upload": 1 },
            { "name": "colorize", "label": "Colorize?", "type": "string", "hint": "Yes/No" }
        ],
        "prompt": "Restore this old damaged photograph. Remove scratches and tears. Sharpen details. {colorize} colorization.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0e59-4221-bd18-9b3886bd683e",
        "icon": "Swords",
        "categoryId": "a101c3f9-a0fe-498b-88d1-02ad07c3266b",
        "name": "Fantasy Background Creator",
        "label": "Fantasy Scene",
        "slug": "fantasy-background-creator-1",
        "params": [
            { "name": "subject", "label": "Subject", "type": "file", "max_upload": 1 },
            { "name": "fantasy_world", "label": "World Type", "type": "string", "hint": "e.g., Enchanted Forest, Alien Planet" },
            { "name": "elements", "label": "Magical Elements", "type": "string", "hint": "e.g., Glowing mushrooms, Floating islands" }
        ],
        "prompt": "Composite the subject into a {fantasy_world} environment containing {elements}. Epic fantasy digital art style.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0f2b-482b-a13b-049ef26fe88d",
        "icon": "Laptop",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Sleek Tech Product",
        "label": "Tech Gadget Shoot",
        "slug": "sleek-tech-product",
        "params": [
            { "name": "product_image", "label": "Product Image", "type": "file", "max_upload": 1 },
            { "name": "background_color", "label": "Background", "type": "string", "hint": "e.g., Matte Black, Neon Blue" },
            { "name": "angle", "label": "Camera Angle", "type": "string", "hint": "e.g., Top-down, Isometric" }
        ],
        "prompt": "Futuristic product photography of a gadget on a {background_color} surface, shot from a {angle} perspective. High-tech lighting, sharp details.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-0fc8-46f2-a974-f36bc7aebde5",
        "icon": "Gem",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Luxury Jewelry Showcase",
        "label": "Jewelry Shoot",
        "slug": "luxury-jewelry-showcase",
        "params": [
            { "name": "jewelry_image", "label": "Jewelry Photo", "type": "file", "max_upload": 1 },
            { "name": "surface", "label": "Surface Material", "type": "string", "hint": "e.g., Black Velvet, White Marble" },
            { "name": "sparkle_intensity", "label": "Sparkle", "type": "string", "hint": "Subtle, Intense" }
        ],
        "prompt": "Macro photography of luxury jewelry on {surface}. {sparkle_intensity} light reflections to highlight the gem cuts. Elegant, expensive look.",
        "visibility": true,
        "isFree": false,
        "tier": "pro"
    },
    {
        "id": "a101c54a-1068-4ae0-be02-2ad637e5f150",
        "icon": "Sparkles",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Cosmetic Bottle Splash",
        "label": "Cosmetic Splash",
        "slug": "cosmetic-bottle-splash",
        "params": [
            { "name": "bottle_image", "label": "Bottle Photo", "type": "file", "max_upload": 1 },
            { "name": "liquid_type", "label": "Liquid Element", "type": "string", "hint": "e.g., Water splash, Rose petals, Milk" },
            { "name": "mood", "label": "Mood", "type": "string", "hint": "e.g., Fresh, Dark & Sensual" }
        ],
        "prompt": "Commercial photography of a cosmetic bottle with dynamic {liquid_type} around it. {mood} lighting and atmosphere. High speed photography style.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-1104-47fb-8b64-d43690af4c16",
        "icon": "Footprints",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Streetwear Sneaker Shot",
        "label": "Sneaker Head",
        "slug": "streetwear-sneaker-shot",
        "params": [
            { "name": "shoe_image", "label": "Sneaker Photo", "type": "file", "max_upload": 1 },
            { "name": "environment", "label": "Background City", "type": "string", "hint": "e.g., Tokyo streets, NYC Rooftop" },
            { "name": "vibe", "label": "Vibe", "type": "string", "hint": "e.g., Gritty, Neon, Clean" }
        ],
        "prompt": "Hypebeast sneaker photography floating in a {environment} setting. {vibe} aesthetic. Dramatic side lighting.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-11ad-4274-b07b-34b533dc428f",
        "icon": "Armchair",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Minimalist Furniture",
        "label": "Furniture Studio",
        "slug": "minimalist-furniture",
        "params": [
            { "name": "furniture_image", "label": "Furniture Photo", "type": "file", "max_upload": 1 },
            { "name": "room_type", "label": "Room Context", "type": "string", "hint": "e.g., White studio, Sunlit living room" },
            { "name": "plant_decor", "label": "Plants", "type": "string", "hint": "e.g., Monstera, Fiddle Leaf Fig" }
        ],
        "prompt": "Editorial furniture photography in a {room_type}. Accented with {plant_decor}. Soft natural shadows, architectural composition.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-127d-4a81-88d4-6f955a01fdd6",
        "icon": "Wine",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Beverage Advertisement",
        "label": "Drink Ad",
        "slug": "beverage-advertisement",
        "params": [
            { "name": "drink_image", "label": "Drink/Can Photo", "type": "file", "max_upload": 1 },
            { "name": "fruit_element", "label": "Fresh Ingredients", "type": "string", "hint": "e.g., Sliced lemons, Ice cubes, Mint leaves" },
            { "name": "background", "label": "Background", "type": "string", "hint": "e.g., Summer beach, Solid color" }
        ],
        "prompt": "Refreshing advertisement photography of the beverage. Surrounded by fresh {fruit_element}. {background} background. Condensation droplets on the product.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-136d-4f21-a9fd-d67a0e2d3d2d",
        "icon": "Clock",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Luxury Watch Macro",
        "label": "Watch Macro",
        "slug": "luxury-watch-macro",
        "params": [
            { "name": "watch_image", "label": "Watch Photo", "type": "file", "max_upload": 1 },
            { "name": "texture", "label": "Background Texture", "type": "string", "hint": "e.g., Leather, Carbon Fiber, Dark Wood" },
            { "name": "hands_position", "label": "Review Time", "type": "string", "hint": "10:10" }
        ],
        "prompt": "Extreme close-up macro shot of a wristwatch resting on {texture}. Sharp focus on the dial. Professional horology photography.",
        "visibility": true,
        "isFree": false,
        "tier": "pro"
    },
    {
        "id": "a101c54a-1416-4e8e-8205-152e282f362b",
        "icon": "Leaf",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Organic Skincare",
        "label": "Natural Beauty",
        "slug": "organic-skincare",
        "params": [
            { "name": "product_img", "label": "Product Photo", "type": "file", "max_upload": 1 },
            { "name": "elements", "label": "Natural Elements", "type": "string", "hint": "e.g., Stones, Water, Sand, Leaves" },
            { "name": "lighting", "label": "Light Quality", "type": "string", "hint": "e.g., Dappled sunlight, Soft morning light" }
        ],
        "prompt": "Zen-like product photography for skincare. Placed among {elements} with {lighting}. pure, clean, and organic aesthetic.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-14bd-4036-ada6-1e66456cb4d8",
        "icon": "Layers",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Apparel Flatlay",
        "label": "Clothing Flatlay",
        "slug": "apparel-flatlay",
        "params": [
            { "name": "clothes_img", "label": "Clothing Item", "type": "file", "max_upload": 1 },
            { "name": "accessories", "label": "Accessories", "type": "string", "hint": "e.g., Sunglasses, Camera, Watch" },
            { "name": "background_col", "label": "Background Color", "type": "string", "hint": "e.g., Pastel Pink, Concrete" }
        ],
        "prompt": "Top-down flatlay photography of clothing. Arranged neatly with {accessories} on a {background_col} background. Instagram influencer style.",
        "visibility": true,
        "isFree": true,
        "tier": null
    },
    {
        "id": "a101c54a-1564-4523-a2b7-16e720ac210d",
        "icon": "Car",
        "categoryId": "a101c3f9-9e4f-4f7f-a6b0-0d1276b78f74",
        "name": "Automotive Studio",
        "label": "Car Studio",
        "slug": "automotive-studio",
        "params": [
            { "name": "car_image", "label": "Car Photo", "type": "file", "max_upload": 1 },
            { "name": "floor", "label": "Floor Type", "type": "string", "hint": "e.g., Wet asphalt, Reflective studio floor" },
            { "name": "lighting_style", "label": "Lighting", "type": "string", "hint": "e.g., Light painting, Overhead softbox" }
        ],
        "prompt": "Studio automotive photography of the vehicle. Sitting on {floor} with {lighting_style}. Sleek, aerodynamic, commercial car look.",
        "visibility": true,
        "isFree": true,
        "tier": null
    }
];
