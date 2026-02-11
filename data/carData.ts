export const carData = {
    name: "LaFerrari",
    brand: "Ferrari",
    fullName: "Ferrari LaFerrari",
    tagline: "The Definitive Hypercar",
    year: 2015,
    price: "$1,420,000",
    priceNote: "MSRP · Limited to 499 Units",

    // Hero section
    hero: {
        subtitle: "HY-KERS HYBRID HYPERCAR",
        cta: "Inquire Now",
    },

    // Design section
    design: {
        title: "Design",
        subtitle: "Aerodynamic Perfection",
        description:
            "Every curve of the LaFerrari is sculpted by wind. Its radical silhouette is the result of extensive CFD analysis and over 5,000 hours of wind-tunnel testing. Active aerodynamic elements — including a rear diffuser and front flaps — generate downforce dynamically, delivering unmatched grip without sacrificing elegance. The body flows like liquid carbon fiber, each surface functional, each line deliberate.",
        highlights: [
            "Active aerodynamics with mobile rear diffuser",
            "Carbon-fiber monocoque chassis ‑ 20% stiffer, 22% lighter",
            "Lowest drag coefficient of any road Ferrari",
        ],
    },

    // Engine section
    engine: {
        title: "Engine",
        subtitle: "Hybrid V12 Masterpiece",
        type: "6.3L V12 + HY-KERS Electric",
        power: "950 CV",
        powerDetail: "800 CV V12 + 163 CV Electric",
        torque: "900 Nm",
        topSpeed: "350+ km/h",
        acceleration: "< 3s 0-100 km/h",
        acceleration200: "< 7s 0-200 km/h",
        weight: "1,255 kg",
        weightDistribution: "41% / 59%",
    },

    // Specs grid
    specs: [
        { label: "Engine", value: "6.3L V12 Hybrid", unit: "" },
        { label: "Total Power", value: "950", unit: "CV" },
        { label: "Top Speed", value: "350+", unit: "km/h" },
        { label: "0-100 km/h", value: "<3.0", unit: "sec" },
        { label: "0-200 km/h", value: "<7.0", unit: "sec" },
        { label: "Weight", value: "1,255", unit: "kg" },
        { label: "Torque", value: "900", unit: "Nm" },
        { label: "Production", value: "499", unit: "units" },
    ],

    // Features
    features: [
        {
            title: "Active Aero",
            description:
                "Electronically controlled front flaps and rear diffuser adapt in real-time, maximizing downforce in corners and minimizing drag on straights.",
            icon: "aero",
        },
        {
            title: "HY-KERS System",
            description:
                "Derived directly from Formula 1 technology, the hybrid system harvests kinetic energy under braking and deploys instant electric torque out of corners.",
            icon: "hybrid",
        },
        {
            title: "Carbon Architecture",
            description:
                "The entire monocoque, body panels, and seats are constructed from carbon fiber, creating an extraordinary power-to-weight ratio of 1.32 kg/CV.",
            icon: "carbon",
        },
        {
            title: "Virtual Diff",
            description:
                "Ferrari's E-Diff3 electronic differential, F1-Trac traction control, and magnetorheological dampers unite to deliver surgical precision at any speed.",
            icon: "diff",
        },
    ],

    // Canvas config
    canvas: {
        totalFrames: 181,
        imageFolderPath: "/images/Ferrari LaFerrari zip",
        filenamePrefix: "ezgif-frame-",
        filenameExtension: ".jpg",
        padLength: 3,
    },
} as const;

export type CarData = typeof carData;
