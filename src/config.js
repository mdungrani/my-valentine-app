
// src/config.js
// src/config.js
export const config = {
    // Global Metadata
    title: "Forever Yours",
    subTitle: "A celebration of our love",

    // Tribute Profile
    tribute: {
        // Place your husband's photo here: public/images/husband.jpg
        profileImage: "/images/husband.jpg",
        // Background image: public/images/mannu's Fav/IMG_3940.JPG
        bannerImage: "/images/mannu's Fav/IMG_3940.JPG",
        name: "My Forever Valentine",
        bio: "Celebrating the love of my life, my best friend, and my soulmate.",
        quote: "You are my sun, my moon, and all my stars.",
    },

    // Landing Page
    landing: {
        heroTitle: "To My Forever\nValentine",
        heroSubtitle: "Every day with you is my favorite day.",
        buttonText: "Open Your Gift",
    },

    // Memory Lane
    memoryLane: {
        title: "Our Journey",
        description: "Collecting moments, one memory at a time.",
        // Instructions: Add your photos to public/images/ and update the filenames below.
        memories: [
            {
                id: 1,
                title: "First Spark",
                date: "March 18, 2022",
                description: "When you first came to my home with your father to meet me, I felt something special. I was a bit nervous to make a quick decision, but now whenever I think about that day, I feel like choosing you as my life partner was the best decision I ever made.",
                image: "/images/IMG_4535.JPG"
            },
            {
                id: 2,
                title: "Together in Chicago",
                date: "December 30, 2023",
                description: "After miles of distance between India and Chicago, flight finally landed me in your arms. No more screens, just us starting our life together.",
                image: "/images/selfies/s10.JPG"
            },
            {
                id: 3,
                title: "Shubh Vivah",
                date: "December 23, 2024",
                description: "With the witness of the sacred fire (Agni Sakshi) and the blessings of our elders, we took the seven steps (Saptapadi) to become one forever.",
                image: "/images/Traditional Album/IMG_9827.JPG"
            }
        ]
    },

    // Love Letter
    loveLetter: {
        title: "મારા વ્હાલા પતિદેવ,",
        paragraphs: [
            "હું કેટલી નસીબદાર છું કે મને તારા જેવો જીવનસાથી મળ્યો. તું મારી દુનિયામાં આવ્યો અને મારું જીવન ખુશીઓથી ભરી દીધું.",
            "આપણે બંને એકબીજા માટે પરફેક્ટ છીએ - એક એકદમ ડિસન્ટ અને જવાબદારી વાળો, અને હું થોડી પાગલ! પણ કહેવાય છે ને કે વિરોધાભાસી સ્વભાવ જ સૌથી સુંદર જોડી બનાવે છે. તું મારો માસ્ટરશેફ અને હું તારી શૂ-શેફ (Sous-chef).",
            "મને બહુ જ ગમે છે જ્યારે હું રસોઈ બનાવતી હોઉં અને તું રસોડામાં આવીને મને વહાલ કરે છે. તારી એ મીઠી પપ્પીઓ (બચ્ચીઓ) ની હું હંમેશા રાહ જોતી હોઉં છું.",
            "હું ખરેખર દુનિયાની સૌથી લકી છોકરી છું જેને તારા જેવો પતિ મળ્યો છે. તું હંમેશા મારી કેટલી સંભાળ રાખે છે અને મને જે જોઈએ તે બધું લાવી આપે છે.",
            "તારા વગરની મારી સવાર અને તારા વગરની સાંજ હું કલ્પી પણ નથી શકતી. તું છે તો હું છું, અને આપણો પ્રેમ જ મારી શક્તિ છે. તું મારો શ્વાસ, મારો વિશ્વાસ અને મારું સર્વસ્વ છે."
        ],
        closing: "તારી જ,",
        signature: "જમકુ" // Jamku
    },

    // Occasions Gallery
    occasions: {
        title: "Moments Captured",
        description: "Every picture tells a story of us.",
        categories: ["All", "Our Selfies", "Travel", "Mannu's Fav", "Traditional Album"],
        gallery: [
            // Our Selfies
            { id: 1, category: "Our Selfies", image: "/images/selfies/s1.JPG", caption: "Just Us" },
            { id: 2, category: "Our Selfies", image: "/images/selfies/s2.jpg", caption: "Smile!" },
            { id: 3, category: "Our Selfies", image: "/images/selfies/s3.JPG", caption: "Love" },
            { id: 4, category: "Our Selfies", image: "/images/selfies/s4.JPG", caption: "Happy Moments" },
            { id: 5, category: "Our Selfies", image: "/images/selfies/s5.JPG", caption: "Together" },
            { id: 6, category: "Our Selfies", image: "/images/selfies/s6.jpg", caption: "Sweetness" },
            { id: 7, category: "Our Selfies", image: "/images/selfies/s7.JPG", caption: "Cheers" },
            { id: 8, category: "Our Selfies", image: "/images/selfies/s8.JPG", caption: "Forever" },
            { id: 9, category: "Our Selfies", image: "/images/selfies/s9.JPG", caption: "Us" },
            { id: 10, category: "Our Selfies", image: "/images/selfies/s10.JPG", caption: "Memories" },
            { id: 11, category: "Our Selfies", image: "/images/selfies/s11.JPG", caption: "Best Friend" },
            { id: 12, category: "Our Selfies", image: "/images/selfies/s12.JPG", caption: "My Love" },
            { id: 13, category: "Our Selfies", image: "/images/selfies/s13.JPG", caption: "Adventure" },
            { id: 14, category: "Our Selfies", image: "/images/selfies/s14.JPG", caption: "Laughter" },
            { id: 15, category: "Our Selfies", image: "/images/selfies/s16.JPG", caption: "Everything" },

            // Travel
            { id: 16, category: "Travel", image: "/images/travel/t1.jpg", caption: "Wanderlust" },
            { id: 17, category: "Travel", image: "/images/travel/t2.jpg", caption: "Exploring" },
            { id: 18, category: "Travel", image: "/images/travel/t3.jpg", caption: "New Places" },
            { id: 19, category: "Travel", image: "/images/travel/t4.jpg", caption: "Adventure Time" },
            { id: 20, category: "Travel", image: "/images/travel/t6.jpg", caption: "Scenic View" },
            { id: 21, category: "Travel", image: "/images/travel/t7.jpg", caption: "Beautiful" },
            { id: 22, category: "Travel", image: "/images/travel/t8.jpg", caption: "Getting Lost" },
            { id: 23, category: "Travel", image: "/images/travel/t9.JPG", caption: "Travel Diaries" },
            { id: 24, category: "Travel", image: "/images/travel/t10.JPG", caption: "Discovering" },
            { id: 25, category: "Travel", image: "/images/travel/t11.jpg", caption: "Journey" },

            { id: 26, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_0953.JPG", caption: "Favorite" },
            { id: 27, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_3708 (1).JPG", caption: "Cherished" },
            { id: 28, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_3716.JPG", caption: "Special" },
            { id: 29, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_3724.JPG", caption: "Love This" },
            { id: 30, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_3940.JPG", caption: "Precious" },
            { id: 31, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_4516.JPG", caption: "Memorable" },
            { id: 32, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_4785.JPG", caption: "Heartwarming" },
            { id: 33, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_5149.JPG", caption: "Joy" },
            { id: 34, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_5480.JPG", caption: "Smile" },
            { id: 35, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_5582.JPG", caption: "Happiness" },
            { id: 36, category: "Mannu's Fav", image: "/images/mannu's Fav/IMG_8417.JPG", caption: "Forever" },

            { id: 37, category: "Traditional Album", image: "/images/Traditional Album/IMG_0261.JPG", caption: "Tradition" },
            { id: 38, category: "Traditional Album", image: "/images/Traditional Album/IMG_0263.JPG", caption: "Culture" },
            { id: 39, category: "Traditional Album", image: "/images/Traditional Album/IMG_0354.JPG", caption: "Memories" },
            { id: 40, category: "Traditional Album", image: "/images/Traditional Album/IMG_0495.JPG", caption: "Family" },
            { id: 41, category: "Traditional Album", image: "/images/Traditional Album/IMG_9070.JPG", caption: "Celebration" },
            { id: 42, category: "Traditional Album", image: "/images/Traditional Album/IMG_9827.JPG", caption: "Joy" },
            { id: 43, category: "Traditional Album", image: "/images/Traditional Album/IMG_9829.JPG", caption: "Together" },
        ]
    }
};
