const products = [
    {
        id: "kitchen-1",
        category: "kitchen",
        name: "Electric Kettle",
        price: 24.99,
        image: "electrickettle.png",
        description: `Make your daily kitchen routine easier with
this stainless-steel electric kettle. Designed for
everyday use, it helps you heat water for tea,
coffee, instant noodles, and other hot beverages.
Its compact design fits conveniently on kitchen
counters, while the easy-to-use controls make it
suitable for everyday cooking needs. The simple
design also makes it easy to handle and store.`,
        features: [
            "Fast heating",
            "Easy to use",
            "Compact design"
        ]
    },

    {
        id: "kitchen-2",
        category: "kitchen",
        name: "Kitchen Blender",
        price: 39.99,
        image: "kitchenblender.png",
        description: `Make food preparation easier with this versatile kitchen blender, ideal for blending fruits, preparing smoothies, mixing ingredients, and making sauces. Its practical design makes it a useful addition to your everyday kitchen routine. Whether you're preparing a quick breakfast or experimenting with new recipes, this blender helps you achieve smooth and consistent results.`,

features: [
    "Versatile blending for everyday recipes",
    "Suitable for smoothies, sauces, and fruit drinks",
    "Practical design for everyday kitchen use"
]
    },

    {
        id: "kitchen-3",
        category: "kitchen",
        name: "Digital Kitchen Scale",
        price: 15.99,
        image: "kitchenscale.png",
        description: `Measure ingredients accurately with this digital kitchen scale, making it easier to follow recipes and prepare meals. Its compact design fits conveniently on kitchen counters and can be stored without taking up much space. Whether you're measuring flour for baking, weighing food portions, or preparing ingredients for cooking, this kitchen scale is a practical addition to your everyday kitchen tools.`,
        features: [
            "Digital display",
            "Compact size",
            "Useful for recipes"
        ]
    },
    {
        id: "makeup-1",
        category:"makeup",
        name: "Lip Stick",
        price: 15.99,
        image: "lipstick.png",
        description: `Add a touch of color to your lips with this versatile lipstick, suitable for everyday wear and special occasions. Its smooth application helps create an even finish, allowing you to complement different makeup styles and outfits. Whether you prefer a subtle everyday look or a bold statement, this lipstick is a useful addition to your makeup collection.`,

features: [
    "Smooth application",
    "Suitable for everyday wear and special occasions",
    "Complements different makeup styles"
]
    },
    {
        id: "makeup-2",
        category:"makeup",
        name: "Lip Gloss",
        price: 20.99,
        image: "lipgloss.png",
        description: `Give your lips a glossy finish with this versatile lip gloss. Its lightweight feel and easy application make it suitable for adding shine to your everyday makeup look or completing a more polished style for special occasions. Wear it on its own for a simple, glossy appearance or pair it with lipstick for an extra touch of shine.`,

features: [
    "Glossy finish",
    "Easy application",
    "Can be worn alone or over lipstick"
]
    },
    {
        id: "makeup-3",
        category:"makeup",
        name: "Highligther",
        price: 25.99,
        image: "highligther.png",
        description: `Enhance your makeup look with this highlighter, designed to add a luminous glow to selected areas of the face. Apply it to the cheekbones, brow bones, or the bridge of the nose to create a radiant finish. Its versatile use makes it suitable for both subtle daytime makeup and more glamorous evening looks.`,

features: [
    "Adds a radiant glow",
    "Suitable for different makeup styles",
    "Can be applied to multiple areas of the face"
]
    },
    {
        id: "clothing-1",
        category:"clothing",
        name: "Shirt",
        price: 4.99,
        image: "shirt.png",
        description: `Refresh your wardrobe with this versatile shirt, suitable for casual outings, everyday activities, and social occasions. Its classic design makes it easy to pair with jeans, trousers, or other wardrobe essentials. Whether worn on its own or layered under a jacket, this shirt offers a simple and adaptable addition to your clothing collection.`,

features: [
    "Versatile everyday style",
    "Easy to pair with different outfits",
    "Suitable for casual and social occasions"
]
    },
    {
        id: "clothing-2",
        category:"clothing",
        name: "Pant",
        price: 5.99,
        image: "pant.png",
        description: `Complete your everyday outfits with these versatile pants, designed to complement a variety of shirts, tops, and jackets. Their practical style makes them suitable for daily activities, casual outings, and informal gatherings. Pair them with sneakers for a relaxed look or dress shoes for a more polished appearance.`,

features: [
    "Versatile design",
    "Easy to pair with different tops",
    "Suitable for everyday wear and casual outings"
]
    },
    {
        id: "clothing-3",
        category:"clothing",
        name: "Jacket",
        price: 9.99,
        image: "jacket.png",
        description: `Add a stylish layer to your wardrobe with this versatile jacket, suitable for casual outings and changing weather conditions. Its adaptable design makes it easy to wear over shirts, T-shirts, and sweaters. Pair it with jeans or pants to create a coordinated outfit for everyday activities and outdoor occasions.`,

features: [
    "Versatile layering option",
    "Easy to coordinate with different outfits",
    "Suitable for casual and outdoor wear"
]
    },
    {
        id: "toys-1",
        category:"toys",
        name: "Unicorn",
        price: 3.99,
        image: "unicorn.png",
        description: `Bring a little magic to playtime with this adorable unicorn toy. Featuring a charming fantasy-inspired design, it makes a lovely companion for imaginative adventures, pretend play, and storytelling. It can also be a delightful gift for children who enjoy magical creatures and colorful toys.`,

features: [
    "Cute fantasy-inspired design",
    "Encourages imaginative play",
    "Suitable for gifting"
]
    },
    {
        id: "toys-2",
        category:"toys",
        name: "Bear",
        price: 5.99,
        image: "bear.png",
        description: `Add a cuddly companion to your toy collection with this adorable bear toy. Its friendly appearance makes it a lovely choice for pretend play, storytelling, and everyday fun. Whether given as a gift or added to a child's collection, this bear toy brings a touch of charm to playtime.`,

features: [
    "Adorable bear design",
    "Encourages creative storytelling",
    "Great gift idea for children"
]
    },
    {
        id: "toys-3",
        category:"toys",
        name: "Spider Man",
        price: 8.99,
        image: "spider.png",
        description: `Bring superhero adventures to life with this Spider-Man toy, inspired by the popular web-slinging hero. Children can use it to create exciting pretend-play stories, imagine heroic missions, and invent their own adventures. It makes a fun addition to a superhero toy collection and a great gift for young fans.`,

features: [
    "Spider-Man superhero design",
    "Encourages imaginative superhero play",
    "Great addition to superhero collections"
]
    },
    {
        id: "pcs-1",
        category:"pcs",
        name: "Mouse",
        price: 7.99,
        image: "mouse.png",
        description: `Navigate your computer with ease using this versatile computer mouse. Designed for everyday computing, it is suitable for browsing the internet, working on documents, studying, and enjoying games. Its practical design makes it a useful accessory for both home and office setups.`,

features: [
    "Convenient computer navigation",
    "Suitable for work, study, and browsing",
    "Practical everyday design"
]
    },
    {
        id: "pcs-2",
        category:"pcs",
        name: "Keyboard",
        price: 10.99,
        image: "keyboard.png",
        description: `Make typing easier with this versatile computer keyboard, suitable for writing documents, completing assignments, browsing the internet, and everyday computer use. Its practical layout helps you enter text and commands efficiently, making it a useful addition to a home, school, or office workstation.`,

features: [
    "Convenient typing layout",
    "Suitable for work, study, and everyday use",
    "Useful for entering text and commands"
]
    },
    {
        id: "pcs-3",
        category:"pcs",
        name: "CPU",
        price: 30.99,
        image: "cpu.png",
        description: `Power your desktop computing experience with this computer processing unit (CPU), designed to handle instructions and perform calculations that help your computer run applications. The processor's performance depends on its specific model and specifications, making it important to choose one that suits your computing needs, whether for everyday tasks, productivity, or gaming.`,

features: [
    "Processes instructions and calculations",
    "Supports a wide range of computing tasks",
    "Performance varies by model and specifications"
]
    },
    {
        id: "books-1",
        category:"books",
        name: "Atomic Habits",
        price: 6.59,
        image: "atomic.png",
        description: `Discover how small, consistent changes can lead to remarkable improvements with Atomic Habits by James Clear. This popular self-improvement book explains how habits are formed and how everyday routines can be adjusted to support personal growth. With practical strategies and relatable examples, it helps readers build positive habits, reduce unwanted behaviors, and make lasting changes in their daily lives.`,

features: [
    "Practical strategies for building better habits",
    "Explores behavior change and personal growth",
    "Suitable for readers interested in self-improvement"
]
    },
    {
        id: "books-2",
        category:"books",
        name: "Psychology of Money",
        price: 5.99,
        image: "psycholo.png",
        description: `Explore the relationship between human behavior and financial decisions with The Psychology of Money by Morgan Housel. Through engaging stories and practical insights, the book explains how emotions, personal experiences, patience, and risk influence the way people manage money. It offers a fresh perspective on saving, investing, wealth, and making thoughtful financial decisions.`,

features: [
    "Explores the psychology behind financial decisions",
    "Uses engaging stories and real-world insights",
    "Covers saving, investing, risk, and wealth"
]
    },
    {
        id: "books-3",
        category:"books",
        name: "The Intelligent Investor",
        price: 8.65,
        image: "investor.png",
        description: `Learn the foundations of thoughtful, long-term investing with The Intelligent Investor by Benjamin Graham. This classic investment book introduces key principles such as evaluating investments carefully, maintaining a margin of safety, and avoiding decisions driven by market emotions. It is a valuable resource for readers who want to understand investment discipline and develop a more informed approach to financial markets.`,

features: [
    "Introduces value investing principles",
    "Explains risk management and margin of safety",
    "Focuses on disciplined, long-term investing"
]
    },
    {
        id: "headphones-1",
        category:"headphones",
        name: "Sony Headphone",
        price: 50.99,
        image: "sony.png",
        description: `Enjoy your favorite music with these Sony headphones, designed for listening to music, watching videos, gaming, and making everyday audio more enjoyable. Their practical design makes them suitable for use at home, while studying, or during travel. Whether you're relaxing with a playlist or focusing on your work, these headphones are a useful addition to your audio accessories.`,

features: [
    "Suitable for music and video playback",
    "Useful for studying, travel, and everyday listening",
    "Designed for personal audio enjoyment"
]
    },
    {
        id: "headphones-2",
        category:"headphones",
        name: "Apple Headphone",
        price: 150.99,
        image: "apple.png",
        description: `Experience everyday audio with these Apple headphones, designed to complement your listening and entertainment needs. They are suitable for enjoying music, watching videos, attending online classes, and making calls when supported by the model. Their clean, modern design makes them a practical choice for everyday use with compatible devices.`,

features: [
    "Suitable for music, videos, and compatible calls",
    "Modern, minimalist design",
    "Designed for use with compatible devices"
]
    },
    {
        id: "headphones-3",
        category:"headphones",
        name: "Samsung Headphone",
        price: 45.99,
        image: "sam.png",
        description: `Enjoy convenient audio wherever your day takes you with these Samsung headphones. Suitable for music, video streaming, online meetings, and everyday entertainment, they offer a practical audio option for a variety of activities. Pair them with compatible devices to enjoy your preferred content at home, at work, or on the go.`,

features: [
    "Suitable for music and video streaming",
    "Useful for work, study, and entertainment",
    "Designed to work with compatible devices"
]
    },
    {
        id: "tablets-1",
        category:"tablets",
        name: "Samsung Tablet",
        price: 70.99,
        image: "samtab.png",
        description: `Enjoy a versatile digital experience with this Samsung tablet, suitable for browsing the internet, watching videos, reading e-books, and completing everyday tasks. Its portable design makes it convenient for studying, entertainment, and staying connected while on the go. Depending on the model, it can also support productivity tools and compatible accessories for added convenience.`,

features: [
    "Suitable for study and entertainment",
    "Portable design for everyday use",
    "Supports compatible accessories, depending on the model"
]
    },
    {
        id: "tablets-2",
        category:"tablets",
        name: "Realme Tablet",
        price: 49.99,
        image: "realme.png",
        description: `Make everyday digital activities more convenient with this Realme tablet. Whether you're attending online classes, browsing websites, watching your favorite shows, or reading digital content, it offers a versatile device for daily use. Its lightweight, portable design makes it suitable for use at home, at school, or while traveling.`,

features: [
    "Suitable for online learning and browsing",
    "Useful for videos, reading, and entertainment",
    "Portable design for everyday activities"
]
    },
    {
        id: "tablets-3",
        category:"tablets",
        name: "iPad",
        price: 99.99,
        image: "ipad.png",
        description: `Explore work, learning, and entertainment with this Apple iPad. It is suitable for browsing the web, reading books, watching videos, taking notes, and using a wide range of compatible apps. Depending on the model, support for Apple Pencil and external keyboards can make it useful for drawing, studying, and productivity.`,

features: [
    "Suitable for learning, creativity, and entertainment",
    "Supports a wide range of compatible apps",
    "Apple Pencil and keyboard support vary by model"
]
    },
    {
        id: "gaming-1",
        category:"gaming",
        name: "Joystick",
        price: 19.99,
        image: "joy.png",
        description: `Enhance your gaming experience with this versatile joystick, designed to provide convenient control during gameplay. It is suitable for playing compatible games on supported devices, offering an alternative to keyboard controls for a more interactive experience. Whether you're enjoying racing, adventure, or other supported games, this joystick makes a useful addition to your gaming setup.`,

features: [
    "Convenient gameplay controls",
    "Suitable for compatible games",
    "Designed for supported gaming devices"
]
    },
    {
        id: "gaming-2",
        category:"gaming",
        name: "Joystick Charger",
        price: 4.99,
        image: "joychar.png",
        description: `Keep your compatible gaming controller ready for your next gaming session with this joystick charger. Designed to provide convenient charging, it helps reduce interruptions caused by a low battery. Its practical design makes it a useful accessory for organizing your gaming setup and keeping compatible controllers powered between uses.`,

features: [
    "Convenient controller charging",
    "Helps keep compatible controllers powered",
    "Practical gaming accessory"
]
    },
    {
        id: "gaming-3",
        category:"gaming",
        name: "Gaming Handheld",
        price: 89.99,
        image: "handheld.png",
        description: `Enjoy gaming wherever you go with this portable gaming handheld. Designed for playing compatible games on the move, it offers a convenient alternative to playing on a television or desktop computer. Its compact design makes it suitable for travel, relaxing at home, and enjoying gaming during free time.`,

features: [
    "Portable gaming experience",
    "Compact design for travel",
    "Supports games compatible with the device"
]
    },
    {
        id: "speakers-1",
        category:"speakers",
        name: "Sony Speaker",
        price: 20.99,
        image: "sonysp.png",
        description: `Enjoy your favorite audio with this Sony speaker, suitable for listening to music, podcasts, and other audio content at home or during leisure time. Its versatile design makes it a useful addition to your entertainment setup, whether you're relaxing, spending time with friends, or enjoying your favorite playlists. Features and connectivity options vary by model.`,

features: [
    "Suitable for music and podcasts",
    "Useful for home entertainment",
    "Connectivity options vary by model"
]
    },
    {
        id: "speakers-2",
        category:"speakers",
        name: "BOSE Speaker",
        price: 17.99,
        image: "bose.png",
        description: `Enhance your listening experience with this Bose speaker, designed for enjoying music, podcasts, and other audio content. It can complement a home entertainment setup or provide convenient audio for everyday activities, depending on the model. Its versatile use makes it a practical choice for listeners who appreciate quality audio equipment.`,

features: [
    "Designed for everyday audio enjoyment",
    "Suitable for music and spoken audio",
    "Features and connectivity vary by model"
]
    },
    {
        id: "speakers-3",
        category:"speakers",
        name: "JBL Speakers",
        price: 25.99,
        image: "jbl.png",
        description: `Bring your favorite music to your everyday activities with this JBL speaker. Suitable for listening at home, relaxing with friends, or adding audio to social gatherings, it offers a convenient way to enjoy your preferred content. Depending on the model, it may feature portable construction, wireless connectivity, or other useful audio functions.`,

features: [
    "Suitable for music and social gatherings",
    "Portable options available, depending on the model",
    "Connectivity and audio features vary by model"
]
    },
    {
        id: "desktops-1",
        category:"desktops",
        name: "Desktop Computer",
        price: 149.99,
        image: "desktop.png",
        description: `Build a reliable workspace with this desktop computer, suitable for everyday computing, office tasks, online learning, browsing, and multimedia entertainment. Its desktop setup provides a practical solution for users who need a dedicated computer for home, school, or business use. Depending on its hardware specifications, it can also support demanding applications and gaming.`,

features: [
    "Suitable for work, study, and entertainment",
    "Desktop setup for a dedicated workspace",
    "Performance depends on hardware specifications"
]
    },
    {
        id: "desktops-2",
        category:"desktops",
        name: "Mini PC",
        price: 219.99,
        image: "minipc.png",
        description: `Save desk space with this compact mini PC, designed to handle everyday computing in a small form factor. It is suitable for web browsing, office applications, online classes, and media playback, depending on its specifications. Its compact size makes it a convenient choice for home offices, study areas, and workspaces where space is limited.`,

features: [
    "Compact, space-saving design",
    "Suitable for everyday computing tasks",
    "Ideal for smaller workspaces"
]
    },
    {
        id: "desktops-3",
        category:"desktops",
        name: "All-in-One Desktop",
        price: 359.99,
        image: "onepc.png",
        description: `Simplify your workspace with this all-in-one desktop computer, which combines the computer components and display into a single unit. Its streamlined design helps reduce desk clutter and creates a tidy setup for working, studying, browsing, and entertainment. Depending on the model, it may also include a webcam, speakers, and wireless connectivity for added convenience.`,

features: [
    "Computer and display combined in one unit",
    "Space-saving, streamlined design",
    "Built-in features vary by model"
]
    },
    {
        id: "laptops-1",
        category:"laptops",
        name: "MacBook Pro",
        price: 399.99,
        image: "macpro.png",
        description: `Take your productivity further with the MacBook Pro, a powerful laptop from Apple designed for demanding work, creative projects, and everyday computing. It is suitable for tasks such as programming, video editing, graphic design, and multitasking, depending on the configuration. Its portable design allows you to work, study, and create from different locations.`,

features: [
    "Suitable for demanding tasks and creative work",
    "Supports programming and multitasking",
    "Portable design for work on the go"
]
    },
    {
        id: "laptops-2",
        category:"laptops",
        name: "MacBook Neo",
        price: 249.99,
        image: "macneo.png",
        description: `Enjoy everyday computing with the MacBook Neo, Apple's laptop designed for daily activities such as browsing the web, writing documents, attending online classes, and enjoying multimedia content. Its portable form makes it convenient for students and users who need a laptop for work or entertainment in different settings. Available capabilities depend on the model's specifications.`,

features: [
    "Suitable for everyday computing",
    "Useful for studying and office tasks",
    "Portable laptop design"
]
    },
    {
        id: "laptops-3",
        category:"laptops",
        name: "HP Laptop",
        price: 149.99,
        image: "hp.png",
        description: `Handle your daily tasks with this HP laptop, suitable for working on documents, browsing the internet, attending online meetings, studying, and enjoying entertainment. HP offers laptops in a variety of configurations, making it possible to choose a model that matches your needs and budget. Its portable design helps you stay productive at home, at school, or while traveling.`,

features: [
    "Suitable for work, study, and entertainment",
    "Available in various configurations",
    "Portable design for everyday use"
]
    },
    {
        id: "hard-drives-1",
        category:"hard-drives",
        name: "500 GB Hard Drive",
        price: 49.99,
        image: "gb.png",
        description: `Store your essential files with this 500 GB hard drive, suitable for keeping documents, photos, videos, music, and other digital content. It provides additional storage space for everyday computing needs and helps organize files separately from your computer's main storage. Check the drive's connection type and compatibility before purchasing.`,

features: [
    "500 GB storage capacity",
    "Suitable for documents, photos, and videos",
    "Compatibility depends on the drive interface"
]
    },
    {
        id: "hard-drives-2",
        category:"hard-drives",
        name: "1 TB Hard Drive",
        price: 74.99,
        image: "tb.png",
        description: `Expand your storage space with this 1 TB hard drive, ideal for keeping a growing collection of documents, photographs, videos, applications, and other digital files. It can be used for additional computer storage or file backups, depending on the drive type. Its capacity makes it a practical option for users who need more room for everyday digital content.`,

features: [
    "1 TB storage capacity",
    "Suitable for large collections of digital files",
    "Useful for additional storage and backups"
]
    },
    {
        id: "hard-drives-3",
        category:"hard-drives",
        name: "2 TB Hard Drives",
        price: 109.99,
        image: "tbb.png",
        description: `Keep more of your digital world in one place with this 2 TB hard drive. Its generous storage capacity is suitable for large photo libraries, video collections, work projects, documents, and backups. Whether you're expanding your computer's storage or organizing important files, this drive offers plenty of room for a wide range of digital content.`,

features: [
    "2 TB storage capacity",
    "Suitable for large files and media collections",
    "Useful for expanding storage and backing up files"
]
    },
    {
        id: "trackers-1",
        category:"trackers",
        name: "Smart Ring",
        price: 399.99,
        image: "sring.png",
        description: `Combine modern style with smart technology using this smart ring, designed to make everyday activity tracking convenient. Depending on the model, it may monitor activity levels, sleep patterns, heart rate, and other wellness measurements. Its compact design makes it easy to wear throughout the day, while compatible smartphone apps can help you review your recorded information.`,

features: [
    "Compact, wearable design",
    "Activity and sleep tracking, depending on the model",
    "Compatible smartphone app support varies"
]
    },
    {
        id: "trackers-2",
        category:"trackers",
        name: "Watch Timer",
        price: 249.99,
        image: "wtimer.png",
        description: `Keep track of time with this practical watch timer, suitable for everyday activities, workouts, cooking, studying, and other tasks that require accurate timing. Its timer function helps you measure specific intervals and manage your schedule more conveniently. It is a useful accessory for people who want to stay organized throughout the day.`,

features: [
    "Convenient time measurement",
    "Useful for workouts, studying, and daily tasks",
    "Timer functions vary by model"
]
    },
    {
        id: "trackers-3",
        category:"trackers",
        name: "Health Fitness Tracker",
        price: 39.99,
        image: "htracker.png",
        description: `Stay informed about your daily activity with this health and fitness tracker, designed to help you monitor movement and develop consistent activity habits. Depending on the model, it may record steps, exercise sessions, heart rate, sleep patterns, and other wellness data. Its wearable design makes it convenient to review your activity progress through a compatible display or smartphone app.`,

features: [
    "Tracks daily activity and exercise",
    "Sleep and heart-rate monitoring, depending on the model",
    "Helps review activity trends and progress"
]
    },
    {
        id: "equipment-1",
        category:"equipment",
        name: "Workout Bench",
        price: 299.99,
        image: "bench.png",
        description: `Create a convenient home workout space with this workout bench, designed to support a variety of strength-training exercises. It can be used for exercises such as dumbbell presses, seated workouts, and other supported movements. Its practical design makes it a useful addition to a home gym for people looking to diversify their exercise routines.`,

features: [
    "Supports a variety of strength-training exercises",
    "Suitable for home gym setups",
    "Exercise options depend on the bench design"
]
    },
    {
        id: "equipment-2",
        category:"equipment",
        name: "10kg Dumbbells",
        price: 69.99,
        image: "dumbbells.png",
        description: `Add resistance to your exercise routine with these 10 kg dumbbells, suitable for a variety of strength-training movements. They can be incorporated into exercises for the arms, shoulders, chest, and other muscle groups. Whether used in a home gym or a dedicated workout area, these dumbbells provide a practical option for resistance training.`,

features: [
    "10 kg weight per dumbbell, if specified by the product",
    "Suitable for a variety of strength-training exercises",
    "Useful for home and gym workouts"
]
    },
    {
        id: "equipment-3",
        category:"equipment",
        name: "Pedal Bands",
        price: 24.99,
        image: "pedalbands.png",
        description: `Add variety to your exercise routine with these pedal resistance bands, designed to provide resistance during selected movements. Their compact design makes them convenient for home workouts, stretching routines, and general fitness activities. They can help users incorporate resistance-based movements into their exercise sessions without needing bulky gym equipment.`,

features: [
    "Compact and easy to store",
    "Suitable for selected resistance exercises",
    "Convenient for home fitness routines"
]
    },
    {
        id: "deals-1",
        category: "deals",
        name: "Grip Strengthener",
        price: 25.99,
        image: "grip.png",
        description: `The grip strengthener is a handy fitness accessory designed to help develop hand and forearm strength through resistance exercises. Its compact design makes it suitable for home workouts, gym sessions, and regular exercise routines.`,

features: [
    "Designed to strengthen grip and forearm muscles",
    "Compact and easy to store",
    "Suitable for home and gym workouts"
]
    },
    {
        id: "deals-2",
        category: "deals",
        name: "Pushup Board",
        price: 30.99,
        image: "pushupboard.png",
        description: `The pushup board is a versatile workout accessory designed to support push-up exercises and upper-body training. Its designated hand positions can help users target different muscle groups, depending on the board's design and grip placement.`,

features: [
    "Designed for push-up exercises",
    "Supports upper-body workout routines",
    "Hand positions and target muscles depend on the board design"
]
    },
    
    {
        id: "deals-3",
        category: "deals",
        name: "Insulated Water Bottle",
        price: 19.99,
        image: "insulatedbottle.png",
        description: `The insulated water bottle is a practical companion for staying hydrated at school, work, the gym, or while traveling. Its insulated construction is designed to help maintain beverage temperature, making it useful for everyday hydration.`,

features: [
    "Insulated design helps maintain beverage temperature",
    "Suitable for school, work, travel, and workouts",
    "Reusable option for everyday hydration"
]
    },
    {
        id: "discw-1",
        category:"discw",
        name: "Sweatshirt",
        price: 23.99,
        image: "sweatw.png",
        description: `Stay comfortable on cooler days with this versatile women's sweatshirt, suitable for casual outings, relaxing at home, and everyday activities. Its easy-to-style design pairs well with jeans, leggings, or sweatpants, making it a practical addition to your wardrobe. Wear it on its own or layer it with other clothing for extra comfort in changing weather.`,

features: [
    "Comfortable casual style",
    "Easy to pair with different outfits",
    "Suitable for layering in cooler weather"
]
    },
    {
        id: "discw-2",
        category:"discw",
        name: "Sleeve Tops",
        price: 8.99,
        image: "stopsw.png",
        description: `Refresh your everyday wardrobe with these versatile women's sleeve tops, suitable for casual outings, daily activities, and relaxed occasions. Their adaptable style makes them easy to pair with jeans, skirts, trousers, or shorts. Wear them alone for a simple look or layer them with a jacket or cardigan to create different outfits.`,

features: [
    "Versatile everyday style",
    "Easy to match with different bottoms",
    "Suitable for casual wear and layering"
]
    },
    {
        id: "discw-3",
        category:"discw",
        name: "Sweat Pant",
        price: 19.99,
        image: "spantw.png",
        description: `Enjoy relaxed everyday wear with these women's sweatpants, suitable for lounging, casual outings, and light exercise. Their sporty design makes them easy to pair with T-shirts, sweatshirts, and hoodies. Whether you're relaxing at home or heading out for a comfortable day, these sweatpants offer a versatile option for your casual wardrobe.`,

features: [
    "Relaxed casual style",
    "Easy to pair with tops and sweatshirts",
    "Suitable for lounging and light exercise"
]
    },
    {
        id: "discg-1",
        category:"discg",
        name: "Hair Chalk",
        price: 10.99,
        image: "chalkg.png",
        description: `Add a splash of color to your hairstyle with this hair chalk, perfect for experimenting with fun and creative looks. It allows you to try different colors for parties, special occasions, or everyday styling without committing to permanent hair dye. Create colorful highlights, mix shades, and express your personal style with temporary hair color.`,

features: [
    "Temporary hair coloring",
    "Suitable for creative hairstyles and special occasions",
    "Allows experimentation with different colors"
]
    },
    {
        id: "discg-2",
        category:"discg",
        name: "Heart Ring",
        price: 14.99,
        image: "heartg.png",
        description: `Add a charming touch to your accessories with this heart-shaped ring for girls. Its sweet design makes it a lovely choice for everyday outfits, parties, and special occasions. Wear it on its own for a simple look or combine it with other rings to create a personalized jewelry style. It also makes a thoughtful gift for someone special.`,

features: [
    "Heart-shaped decorative design",
    "Suitable for everyday wear and special occasions",
    "Lovely gift option"
]
    },
    {
        id: "discg-3",
        category:"discg",
        name: "Gold Bracelet",
        price: 23.99,
        image: "braceletg.png",
        description: `Complete your look with this elegant gold bracelet for girls, designed to add a stylish finishing touch to a variety of outfits. Its versatile appearance makes it suitable for casual wear, celebrations, and special occasions. Wear it alone for a simple look or pair it with matching accessories to create a coordinated style.`,

features: [
    "Elegant gold-colored appearance",
    "Suitable for casual wear and special occasions",
    "Easy to pair with other accessories"
]
    },
    {
        id: "discb-1",
        category:"discb",
        name: "Socks",
        price: 4.99,
        image: "socksb.png",
        description: `Keep little feet comfortable with these versatile boys' socks, suitable for school, everyday activities, and casual outings. They pair easily with sneakers, school shoes, and other everyday footwear. Their practical design makes them a useful wardrobe essential for regular wear, whether at home, at school, or during outdoor activities.`,

features: [
    "Suitable for everyday wear and school",
    "Easy to pair with different types of footwear",
    "Practical wardrobe essential"
]
    },
    {
        id: "discb-2",
        category:"discb",
        name: "Shoes",
        price: 13.99,
        image: "shoesb.png",
        description: `Complete any outfit with these versatile boys' shoes, suitable for school, casual outings, and everyday activities. Their adaptable style makes them easy to pair with jeans, trousers, shorts, and other clothing. Whether heading to school or spending time outdoors, these shoes are a practical addition to a boy's footwear collection.`,

features: [
    "Versatile everyday style",
    "Suitable for school and casual outings",
    "Easy to coordinate with different outfits"
]
    },
    {
        id: "discb-3",
        category:"discb",
        name: "Tie",
        price: 3.99,
        image: "tieb.png",
        description: `Add a smart finishing touch to formal outfits with these boys' ties. Suitable for school uniforms, family celebrations, ceremonies, and special occasions, they pair well with dress shirts, trousers, and suits. Their classic accessory style helps create a neat, coordinated appearance for both formal events and everyday school wear.`,

features: [
    "Suitable for school uniforms and formal events",
    "Pairs well with dress shirts and suits",
    "Adds a polished finishing touch"
]
    },
    {
        id: "home-decor-1",
        category:"home-decor",
        name: "Light Lamp",
        price: 29.99,
        image: "lamp.png",
        description: `Brighten your space with this versatile light lamp, suitable for bedrooms, study areas, living rooms, and workspaces. Its practical design provides a convenient lighting option for reading, working, or creating a comfortable atmosphere in your home. Place it on a desk, bedside table, or another suitable surface to complement your everyday lighting needs.`,

features: [
    "Suitable for bedrooms and workspaces",
    "Useful for reading and everyday lighting",
    "Versatile design for different interiors"
]
    },
    {
        id: "home-decor-2",
        category:"home-decor",
        name: "Picture Light",
        price: 17.99,
        image: "picturelight",
        description: `Highlight your favorite artwork, photographs, and framed pictures with this elegant picture light. Designed to draw attention to wall displays, it can add a decorative touch to living rooms, bedrooms, hallways, and galleries. Its focused lighting helps make treasured pictures stand out while complementing your interior decor.`,

features: [
    "Designed to highlight artwork and photographs",
    "Adds decorative lighting to wall displays",
    "Suitable for homes and gallery-style spaces"
]
    },
    {
        id: "home-decor-3",
        category:"home-decor",
        name: "Coasters",
        price: 20.99,
        image: "coasters",
        description: `Protect your tabletops from drink marks and everyday spills with these practical coasters. Ideal for placing under cups, mugs, and glasses, they help keep dining tables, desks, and coffee tables tidy. Their decorative appeal also makes them a useful addition to your dining setup, whether you're enjoying a drink alone or entertaining guests.`,

features: [
    "Helps protect surfaces from drink marks",
    "Suitable for cups, mugs, and glasses",
    "Practical for everyday use and entertaining"
]
    },
    {
        id: "dining-1",
        category:"dining",
        name: "Cutting Board",
        price: 12.99,
        image: "cuttingboard.png",
        description: `Make everyday food preparation easier with this practical cutting board, suitable for chopping vegetables, slicing fruits, and preparing ingredients for your favorite recipes. It provides a convenient surface for kitchen tasks and helps keep your countertops organized during meal preparation. Its versatile design makes it a useful essential for both beginner cooks and experienced home chefs.`,

features: [
    "Suitable for chopping fruits and vegetables",
    "Convenient surface for food preparation",
    "Useful for everyday kitchen tasks"
]
    },
    {
        id: "dining-2",
        category:"dining",
        name: "Storage Containers",
        price: 19.99,
        image: "storagecontainers.png",
        description: `Keep your kitchen organized with these versatile storage containers, ideal for storing dry ingredients, snacks, leftovers, and other food items. They help organize cupboards, pantry shelves, and refrigerators while making stored ingredients easier to access. Their practical design makes them useful for everyday food storage and kitchen organization.`,

features: [
    "Suitable for storing various food items",
    "Helps organize kitchen cupboards and shelves",
    "Useful for everyday food storage"
]
    },
    {
        id: "dining-3",
        category:"dining",
        name: "Potato Slicer",
        price: 21.99,
        image: "potato.png",
        description: `Prepare potatoes for homemade fries, chips, and other delicious dishes with this practical potato slicer. Designed to help cut potatoes into convenient pieces, it can make food preparation quicker and more consistent. It is a useful kitchen tool for preparing ingredients for snacks, side dishes, and everyday meals.`,

features: [
    "Helps slice potatoes for different recipes",
    "Useful for preparing fries and chips",
    "Convenient addition to kitchen tools"
]
    },
    {
        id: "smart-home-1",
        category:"smart-home",
        name: "Air Purifier",
        price: 149.99,
        image: "air.png",
        description: `Improve your indoor air environment with this air purifier, designed to filter airborne particles from the air in your home or workspace. Depending on the model and filter type, it may help reduce dust, pollen, and other common airborne pollutants. Its practical design makes it suitable for bedrooms, living rooms, offices, and other indoor spaces.`,

features: [
    "Designed to filter airborne particles",
    "Suitable for various indoor spaces",
    "Filter capabilities vary by model"
]
    },
    {
        id: "smart-home-2",
        category:"smart-home",
        name: "Smart Light Bulbs",
        price: 99.99,
        image: "smartlight.png",
        description: `Upgrade your home lighting with these smart light bulbs, designed to offer convenient control over your lighting. Compatible models may allow you to adjust brightness, change light colors, or schedule lighting through a smartphone app or voice assistant. They are a practical addition to bedrooms, living rooms, and other spaces where customizable lighting is useful.`,

features: [
    "Convenient lighting control",
    "Brightness and color options vary by model",
    "Smartphone and voice control on compatible models"
]
    },
    {
        id: "smart-home-3",
        category:"smart-home",
        name: "Smart Plug",
        price: 79.99,
        image: "smartplug.png",
        description: `Make everyday appliances more convenient to manage with this smart plug. When connected to a compatible outlet and configured with its supported app or smart home system, it can let you switch connected devices on or off remotely and set schedules. It is a practical way to add smart control to compatible lamps and other suitable household appliances.`,

features: [
    "Remote on/off control on compatible models",
    "Scheduling options may be available",
    "Compatibility and supported power ratings vary by model"
]
    },
    {
        id: "jewelry-1",
        category:"jewelry",
        name: "Diamond Bracelet",
        price: 89.99,
        image: "diamond.png",
        description: `Add a touch of elegance to your jewelry collection with this diamond bracelet, designed to complement both everyday outfits and special occasion wear. Its sparkling appearance creates a sophisticated finishing touch, making it suitable for celebrations, formal events, and thoughtful gifting. Wear it on its own for a refined look or pair it with matching jewelry for a coordinated style.`,

features: [
    "Elegant, sparkling design",
    "Suitable for special occasions and everyday styling",
    "Pairs well with other jewelry"
]
    },
    {
        id: "jewelry-2",
        category:"jewelry",
        name: "Gold Necklace",
        price: 109.9,
        image: "goldnecklace.png",
        description: `Complete your look with this elegant gold necklace, a versatile accessory suitable for casual outfits, formal events, and celebrations. Its timeless appearance makes it easy to wear on its own or layer with other necklaces for a personalized style. It also makes a thoughtful gift for birthdays, anniversaries, and other special occasions.`,

features: [
    "Timeless gold-colored appearance",
    "Suitable for casual and formal outfits",
    "Great gift option for special occasions"
]
    },
    {
        id: "jewelry-3",
        category:"jewelry",
        name: "Acrylic Bangles",
        price: 65.99,
        image: "acrylic.png",
        description: `Add color and personality to your accessories with these acrylic bangles. Their lightweight, decorative design makes them easy to pair with casual clothing, festive outfits, and traditional styles. Wear them individually for a simple look or stack several together to create a bold, coordinated accessory combination.`,

features: [
    "Lightweight acrylic design",
    "Suitable for casual and festive outfits",
    "Can be worn individually or stacked"
]
    },
    {
        id: "handbags-1",
        category:"handbags",
        name: "Black Leather Bag",
        price: 13.99,
        image: "blackleather.png",
        description: `Complete your everyday style with this classic black leather bag, designed to complement a variety of outfits and occasions. Its timeless appearance makes it suitable for work, shopping, casual outings, and travel. The versatile black finish pairs easily with different clothing styles, while its practical design provides a convenient way to carry your everyday essentials.`,

features: [
    "Classic black leather-style design",
    "Suitable for everyday use and outings",
    "Versatile style that complements different outfits"
]
    },
    {
        id: "handbags-2",
        category:"handbags",
        name: "Gucci Handbag",
        price: 99.99,
        image: "gucci.png",
        description: `Add a fashionable touch to your accessories collection with this Gucci bag, inspired by the brand's distinctive luxury style. Its elegant appearance makes it suitable for social gatherings, shopping, travel, and special occasions. Pair it with casual or formal outfits to create a polished look while carrying your everyday essentials in style.`,

features: [
    "Designer-inspired appearance",
    "Suitable for casual and formal occasions",
    "Stylish accessory for everyday essentials"
]
    },
    {
        id: "handbags-3",
        category:"handbags",
        name: "Puffer Tote Bag",
        price: 94.99,
        image: "puffertote.png",
        description: `Carry your daily essentials in style with this puffer tote bag, featuring a soft, padded design that adds a modern touch to everyday outfits. Its roomy interior makes it suitable for carrying personal belongings, books, shopping items, and other necessities. Ideal for daily errands, casual outings, and travel, this tote combines a distinctive appearance with practical versatility.`,

features: [
    "Soft, padded puffer design",
    "Roomy space for everyday essentials",
    "Suitable for shopping, outings, and travel"
]
    },
    {
        id: "footwear-1",
        category:"footwear",
        name: "Sneakers",
        price: 15.99,
        image: "sneakers.png",
        description: `Step into everyday comfort with these versatile sneakers, suitable for casual outings, walking, travel, and daily activities. Their sporty design makes them easy to pair with jeans, joggers, shorts, and other casual outfits. Whether you're heading out with friends or running everyday errands, these sneakers are a practical addition to your footwear collection.`,

features: [
    "Sporty, versatile design",
    "Suitable for walking and everyday activities",
    "Easy to pair with casual outfits"
]
    },
    {
        id: "footwear-2",
        category:"footwear",
        name: "Sandals",
        price: 20.99,
        image: "sandals.png",
        description: `Enjoy easygoing style with these versatile sandals, ideal for warm-weather outings, casual gatherings, and everyday wear. Their open design makes them a convenient choice for relaxed occasions, while their adaptable appearance pairs well with shorts, dresses, skirts, and casual trousers. They are a practical addition to any footwear collection.`,

features: [
    "Open design for casual wear",
    "Suitable for warm-weather outings",
    "Easy to coordinate with different outfits"
]
    },
    {
        id: "footwear-3",
        category:"footwear",
        name: "Leather Clogs",
        price: 20.99,
        image: "leatherclogs.png",
        description: `Add a distinctive touch to your footwear collection with these leather clogs, combining a classic look with practical everyday styling. They are suitable for casual outings, relaxed activities, and pairing with jeans, trousers, or other everyday clothing. Their versatile design makes them an alternative to conventional sandals and shoes.`,

features: [
    "Classic leather-style appearance",
    "Suitable for casual everyday wear",
    "Pairs well with a variety of outfits"
]
    },
    {
        id: "haircare-1",
        category:"haircare",
        name: "Shampoo",
        price: 9.99,
        image: "shampoo.png",
        description: `Keep your hair clean and refreshed with this everyday shampoo, designed to remove dirt, excess oil, and product buildup from the hair and scalp. Its easy-to-use formula makes it a practical part of your regular hair-care routine. Suitable results may vary depending on your hair type and the specific formula.`,

features: [
    "Helps cleanse hair and scalp",
    "Removes dirt and excess oil",
    "Suitable for regular hair-care routines"
]
    },
    {
        id: "haircare-2",
        category:"haircare",
        name: "Conditioner",
        price: 7.99,
        image: "conditioner.png",
        description: `Give your hair extra care with this nourishing conditioner, designed to help soften hair and improve manageability after washing. It can help reduce tangling, making hair easier to comb and style. Add it to your hair-care routine for smoother-feeling hair and a well-conditioned finish.`,

features: [
    "Helps soften and condition hair",
    "Makes hair easier to detangle",
    "Supports smoother-feeling hair"
]
    },
    {
        id: "haircare-3",
        category:"haircare",
        name: "Massaging Oil",
        price: 12.99,
        image: "massagingoil.png",
        description: `Enhance your self-care routine with this versatile massaging oil, designed to provide a smooth glide during massage. It can be used for a relaxing massage or as part of a personal-care routine, depending on its ingredients and intended use. Its convenient application makes it a useful addition to your collection of wellness and body-care products.`,

features: [
    "Provides smooth application for massage",
    "Suitable for relaxation and personal care",
    "Intended use depends on the oil's formulation"
]
    },
    {
        id: "fragrances-1",
        category:"fragrances",
        name: "Khamrah Perfume",
        price: 25.99,
        image: "khamrah.png",
        description: `Khamrah perfume offers a rich, warm, and inviting fragrance, ideal for those who enjoy sweet and spicy scent profiles. Its distinctive aroma makes it a stylish choice for special occasions, evenings, or everyday fragrance collections.`,

features: [
    "Warm and sweet fragrance profile",
    "Suitable for evenings and special occasions",
    "A distinctive addition to any perfume collection"
]
    },
    {
        id: "fragrances-2",
        category:"fragrances",
        name: "Gucci Flora Perfume",
        price: 29.99,
        image: "gucciflora.png",
        description: `Gucci Flora perfume features an elegant, floral-inspired fragrance with a fresh and graceful character. Its stylish presentation and feminine scent profile make it a lovely choice for everyday wear, gatherings, and special occasions.`,

features: [
    "Elegant floral-inspired fragrance",
    "Suitable for everyday wear and special occasions",
    "Stylish addition to a fragrance collection"
]
    },
    {
        id: "fragrances-3",
        category:"fragrances",
        name: "Oud Perfume",
        price: 34.99,
        image: "oud.png",
        description: `Oud perfume offers a deep, distinctive fragrance inspired by the rich aroma of oud wood. Its warm and sophisticated scent makes it a great option for those who appreciate bold fragrances for evenings, celebrations, and formal occasions.`,

features: [
    "Rich, oud-inspired fragrance",
    "Warm and sophisticated scent profile",
    "Suitable for celebrations and formal occasions"
]
    },
    {
        id: "skincare-1",
        category:"skincare",
        name: "Hydrating Mask",
        price: 7.99,
        image: "mask.png",
        description: `A hydrating face mask helps replenish skin moisture and leaves the skin feeling soft and refreshed. It is a useful addition to a skincare routine, especially when skin feels dry or needs extra hydration.`,

features: [
    "Helps replenish skin moisture",
    "Leaves skin feeling soft and refreshed",
    "Suitable for adding extra hydration to a skincare routine"
]
    },
    {
        id: "skincare-2",
        category:"skincare",
        name: "Pimple Patches",
        price: 16.99,
        image: "pimple.png",
        description: `Pimple patches are designed to cover individual blemishes and help protect them from dirt and picking. They offer a convenient addition to a skincare routine and are easy to apply when needed.`,

features: [
    "Designed to cover individual blemishes",
    "Helps protect spots from picking and outside contact",
    "Convenient and easy to apply"
]
    },
    {
        id: "skincare-3",
        category:"skincare",
        name: "Face Moisturizer",
        price: 18.95,
        image: "moisturizer.png",
        description: `Face moisturizer helps hydrate the skin and maintain its moisture balance. Its use can leave the face feeling softer and smoother, making it an essential step in a daily skincare routine. The ideal formula depends on your skin type.`,

features: [
    "Helps keep skin hydrated",
    "Supports the skin's moisture balance",
    "Suitable for daily skincare routines"
]
    },
    {
        id: "monitors-1",
        category:"monitors",
        name: "Lenovo Monitor",
        price: 59.99,
        image: "lenmonitor.png",
        description: `The Lenovo monitor provides a practical display solution for work, study, entertainment, and everyday computing. Its design fits a variety of desk setups, while display quality and performance depend on the specific model.`,

features: [
    "Suitable for work, study, and entertainment",
    "Designed for everyday computer use",
    "Display specifications vary by model"
]
    },
    {
        id: "monitors-2",
        category:"monitors",
        name: "Dell Monitor",
        price: 45.99,
        image: "dellmonitor.png",
        description: `The Dell monitor is a versatile choice for home, school, or office setups. It provides screen space for documents, browsing, multitasking, and multimedia, with resolution and other display features depending on the model.`,

features: [
    "Suitable for home and office setups",
    "Useful for multitasking and multimedia",
    "Resolution and display features vary by model"
]
    },
    {
        id: "monitors-3",
        category:"monitors",
        name: "Acer Monitor",
        price: 68.99,
        image: "acermonitor.png",
        description: `The Acer monitor offers a versatile display option for everyday computing, entertainment, and gaming setups. Whether used for studying, working, or enjoying digital content, its specific performance and features depend on the selected model.`,

features: [
    "Suitable for everyday computing and entertainment",
    "Can fit work, study, or gaming setups",
    "Display performance varies by model"
]
    }
];

const detailsContainer = document.getElementById("product-details");

if (detailsContainer) {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    fetch(`/api/products/${productId}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Product not found");
            }

            return response.json();
        })
        .then(product => {

            detailsContainer.innerHTML = `
                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <h1>${product.name}</h1>
                    <h2>Price: $${product.price}</h2>
                    <p>${product.description}</p>

                    <button class="add-to-cart">Add to Cart</button>
                    <button class="buy-now">Buy Now</button>
                </div>

                <div class="product-features">
                    <h3>Features</h3>
                    <ul>
                        ${(product.features || []).map(feature =>
                            `<li>${feature}</li>`
                        ).join("")}
                    </ul>
                </div>
            `;

            // ADD TO CART
            const addToCartButton =
                detailsContainer.querySelector(".add-to-cart");

            addToCartButton.addEventListener("click", () => {
                const cart = JSON.parse(localStorage.getItem("cart")) || [];

                const existingProduct = cart.find(
                    item => item.id === product.id
                );

                if (existingProduct) {
                    existingProduct.quantity += 1;
                } else {
                    cart.push({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        quantity: 1
                    });
                }

                localStorage.setItem("cart", JSON.stringify(cart));

                window.location.href = "cart.html";
            });

            // BUY NOW
            const buyNowButton =
                detailsContainer.querySelector(".buy-now");

            buyNowButton.addEventListener("click", () => {
                const order = {
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                };

                localStorage.setItem(
                    "buyNowOrder",
                    JSON.stringify(order)
                );

                window.location.href = "checkout.html";
            });

        })
        .catch(error => {
            console.error(error);
            detailsContainer.innerHTML = "<p>Unable to load product.</p>";
        });
}
const productList = document.getElementById("product-list");

if (productList) {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    fetch('/api/products')
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            return response.json();
        })
        .then(allProducts => {

            const filteredProducts = allProducts.filter(
                product => product.category === category
            );

            if (filteredProducts.length === 0) {
                productList.innerHTML = "<p>No products found.</p>";
                return;
            }

            productList.innerHTML = filteredProducts.map(product => `
                <div class="product">
                    <a href="product-detail.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}" width="150">
                        <h3>${product.name}</h3>
                    </a>

                    <p>Price: $${product.price}</p>
                    <p>${product.description}</p>
                </div>
            `).join("");

        })
        .catch(error => {
            console.error(error);
            productList.innerHTML = "<p>Unable to load products.</p>";
        });
}
const cartItemsContainer = document.getElementById("cart-items");

if (cartItemsContainer) {
    function displayCart() {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];

        let subtotal = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <p>Your cart is empty.</p>
                <a href="index.html">Continue shopping</a>
            `;
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        width="120"
                    >

                    <div class="cart-item-details">
                        <h3>${item.name}</h3>

                        <p>Price: $${Number(item.price).toFixed(2)}</p>

                        <label>
                            Quantity:
                            <button
                                class="quantity-decrease"
                                data-id="${item.id}"
                            >−</button>

                            <span>${item.quantity}</span>

                            <button
                                class="quantity-increase"
                                data-id="${item.id}"
                            >+</button>
                        </label>

                        <p>
                            Item total:
                            $${(Number(item.price) * item.quantity).toFixed(2)}
                        </p>

                        <button
                            class="remove-cart-item"
                            data-id="${item.id}"
                        >Remove</button>
                    </div>
                </div>
                <hr>
            `).join("");
        }

        cart.forEach(item => {
            subtotal += Number(item.price) * item.quantity;
        });

        document.getElementById("cart-total").textContent =
            "$" + subtotal.toFixed(2);

        const summaryTotal = document.getElementById("summary-total");

        if (summaryTotal) {
            summaryTotal.textContent = "$" + subtotal.toFixed(2);
        }
    }

    cartItemsContainer.addEventListener("click", event => {
        const productId = event.target.dataset.id;

        if (!productId) return;

        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const item = cart.find(product => product.id === productId);

        if (!item) return;

        if (event.target.classList.contains("quantity-increase")) {
            item.quantity += 1;
        }

        if (event.target.classList.contains("quantity-decrease")) {
            item.quantity -= 1;

            if (item.quantity <= 0) {
                const updatedCart = cart.filter(
                    product => product.id !== productId
                );

                localStorage.setItem("cart", JSON.stringify(updatedCart));
                displayCart();
                return;
            }
        }

        if (event.target.classList.contains("remove-cart-item")) {
            const updatedCart = cart.filter(
                product => product.id !== productId
            );

            localStorage.setItem("cart", JSON.stringify(updatedCart));
            displayCart();
            return;
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    });

    displayCart();
}
const checkoutProduct = document.getElementById("checkout-product");

if (checkoutProduct) {
    const order = JSON.parse(localStorage.getItem("buyNowOrder"));

    if (order) {
        checkoutProduct.innerHTML = `
            <div class="checkout-item">
                <img src="${order.image}" alt="${order.name}" width="150">

                <div>
                    <h2>${order.name}</h2>
                    <p>Price: $${Number(order.price).toFixed(2)}</p>
                    <p>Quantity: ${order.quantity}</p>
                    <h3>
                        Total: $${(Number(order.price) * order.quantity).toFixed(2)}
                    </h3>
                </div>
            </div>
        `;
    } else {
        checkoutProduct.innerHTML = `
            <p>No product selected.</p>
            <a href="index.html">Continue shopping</a>
        `;
    }
}

const paymentForm = document.getElementById("payment-form");

if (paymentForm) {
    paymentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const order = JSON.parse(
            localStorage.getItem("buyNowOrder")
        );

        if (!order) {
            document.getElementById("payment-message").textContent =
                "No product selected. Please choose a product first.";
            return;
        }

        document.getElementById("payment-message").textContent =
            "Demo order placed successfully!";

        localStorage.removeItem("buyNowOrder");
    });
}

const paymentMethod = document.getElementById("payment-method");
const demoCardSection = document.getElementById("demo-card-section");
const cardNumber = document.getElementById("card-number");

if (paymentMethod && demoCardSection && cardNumber) {
    paymentMethod.addEventListener("change", function() {
        const isDemoCard = paymentMethod.value === "demo";

        demoCardSection.hidden = !isDemoCard;
        cardNumber.required = isDemoCard;

        if (!isDemoCard) {
            cardNumber.value = "";
        }
    });
}

console.log(category);
console.log(filteredProducts);