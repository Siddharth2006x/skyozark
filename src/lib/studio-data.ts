export type ServiceIconKey =
    | "compass"
    | "sofa"
    | "building"
    | "hammer"
    | "ruler";

export interface ServicePillar {
    id: string;
    title: string;
    href: string;
    icon: ServiceIconKey;
    description: string;
    image: string;
}

export interface StudioProject {
    slug: string;
    title: string;
    category: string;
    image: string;
    alt: string;
    description: string;
}

export interface StudioPillar {
    value: string;
    label: string;
    detail: string;
}

export interface StudioPrinciple {
    eyebrow: string;
    title: string;
    description: string;
}

export interface StudioStage {
    number: string;
    title: string;
    description: string;
}

export interface StudioCollaborationRole {
    number: string;
    title: string;
    description: string;
    responsibilities: string[];
    approach: string;
    focus: string;
}

export const STUDIO_INFO = {
    displayName: "SkyOzark",
    tagline: "Architecture for the pace of everyday life.",
    description:
        "SkyOzark is a Chennai-based architecture and interiors studio. We explore light, shade, movement, and material to shape places around the people who use them.",
    shortLocation: "Chennai, India",
    address:
        "4/26, Gnanamani St, Sathyamurthy Block, Ashok Nagar, Chennai, Tamil Nadu 600083",
};

export const SERVICE_PILLARS = [
    {
        id: "architecture",
        title: "Architecture",
        href: "/services/architecture",
        icon: "compass",
        description:
            "We begin with the character of a site, then work through light, privacy, movement, and form to find a clear architectural idea.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "interior-design",
        title: "Interior Design",
        href: "/services/interior-design",
        icon: "sofa",
        description:
            "Layouts, surfaces, and lighting are composed around daily routines, with comfort and upkeep considered alongside appearance.",
        image: "/images/interior-living.webp",
    },
    {
        id: "construction",
        title: "Project Coordination",
        href: "/services/construction",
        icon: "building",
        description:
            "Drawings, decisions, and site conversations are kept connected so the design intent is easier to interpret as work progresses.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "renovation",
        title: "Renovation",
        href: "/services/renovation",
        icon: "hammer",
        description:
            "We look closely at what an existing space already offers, then plan changes that make it work better without losing its character.",
        image: "/images/interior-kitchen.webp",
    },
] satisfies ServicePillar[];

export const ADDITIONAL_STUDIO_SERVICES: ServicePillar[] = [
    {
        id: "architectural-design",
        title: "Architectural Concept Design",
        href: "/services/architectural-design",
        icon: "compass",
        description:
            "Compare early massing and layout ideas to identify a direction that responds to the brief and the character of the site.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "space-planning",
        title: "Space Planning",
        href: "/services/space-planning",
        icon: "ruler",
        description:
            "Test room sizes, connections, storage, and circulation before committing to a detailed design.",
        image: "/images/interior-living.webp",
    },
    {
        id: "residential-interiors",
        title: "Home Interiors",
        href: "/services/residential-interiors",
        icon: "sofa",
        description:
            "Develop an interior direction around the household's routines, preferred atmosphere, and practical needs.",
        image: "/images/interior-living.webp",
    },
    {
        id: "commercial-interiors",
        title: "Workplace Interiors",
        href: "/services/commercial-interiors",
        icon: "building",
        description:
            "Explore how work areas, shared rooms, and quieter corners can support the daily rhythm of a team.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "budget-planning",
        title: "Scope & Cost Priorities",
        href: "/services/budget-planning",
        icon: "building",
        description:
            "Set out project priorities and identify which design choices need early cost discussion with the appointed professionals.",
        image: "/images/interior-kitchen.webp",
    },
    {
        id: "material-selection",
        title: "Material Studies",
        href: "/services/material-selection",
        icon: "sofa",
        description:
            "Compare finishes for appearance, touch, maintenance, and how they relate to the other surfaces in a room.",
        image: "/images/interior-kitchen.webp",
    },
    {
        id: "execution-coordination",
        title: "Design Coordination",
        href: "/services/execution-coordination",
        icon: "building",
        description:
            "Keep drawings, design decisions, and project questions aligned with the agreed role and scope.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "client-guidance",
        title: "Design Conversations",
        href: "/services/client-guidance",
        icon: "sofa",
        description:
            "Work through options together, recording the choices that shape the next stage of the design.",
        image: "/images/interior-living.webp",
    },
    {
        id: "urban-planning",
        title: "Site Framework Studies",
        href: "/services/urban-planning",
        icon: "compass",
        description:
            "Map the relationships between access, open space, building edges, and movement across a larger site.",
        image: "/images/landscape-residence.webp",
    },
    {
        id: "sustainable-design",
        title: "Climate & Comfort Studies",
        href: "/services/sustainable-design",
        icon: "hammer",
        description:
            "Explore how shade, orientation, ventilation, and material choices could influence comfort in a specific project.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "consultation",
        title: "Initial Consultation",
        href: "/services/consultation",
        icon: "sofa",
        description:
            "Use an introductory conversation to outline the place, the questions you are considering, and possible next steps.",
        image: "/images/interior-kitchen.webp",
    },
];

export const ALL_SERVICES: ServicePillar[] = [
    ...SERVICE_PILLARS,
    ...ADDITIONAL_STUDIO_SERVICES,
];

export const STUDIO_PROJECTS: StudioProject[] = [
    {
        slug: "architecture-in-the-landscape",
        title: "Courtyard Light Study",
        category: "Residential concept · AI visualization",
        image: "/images/modern-villa.webp",
        alt: "Photorealistic AI concept visualization of a contemporary villa",
        description:
            "An unbuilt home study that uses a planted court and deep roof edges to soften daylight and create a sheltered transition between indoors and out.",
    },
    {
        slug: "a-study-in-warmth",
        title: "Quiet Morning",
        category: "Interior concept · AI visualization",
        image: "/images/interior-kitchen.webp",
        alt: "Photorealistic AI concept visualization of a warm kitchen",
        description:
            "A domestic interior exploration pairing a calm work surface with warm timber tones, open daylight, and room for everyday rituals.",
    },
    {
        slug: "modern-workspaces",
        title: "Open Frame",
        category: "Workplace concept · AI visualization",
        image: "/images/studio-hero.webp",
        alt: "Photorealistic AI concept visualization of a modern workplace building",
        description:
            "A speculative shared-work setting organized around a clear central route, filtered light, and places to pause between tasks.",
    },
];

export const STUDIO_PILLARS: StudioPillar[] = [
    {
        value: "01",
        label: "Start with the site",
        detail: "Read its light, edges, and everyday context",
    },
    {
        value: "02",
        label: "Make room to live",
        detail: "Let real routines guide the plan",
    },
    {
        value: "03",
        label: "Choose with care",
        detail: "Keep materials useful and considered",
    },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
    {
        eyebrow: "01 / PLACE",
        title: "Begin with what is there",
        description:
            "Before adding form, we look at the sun, the street, existing trees, neighboring edges, and the qualities worth carrying forward.",
    },
    {
        eyebrow: "02 / USE",
        title: "Let the day shape the plan",
        description:
            "A good layout makes ordinary moments easier. We consider how people arrive, gather, rest, work, store, and move through a space.",
    },
    {
        eyebrow: "03 / MATERIAL",
        title: "Build a quieter palette",
        description:
            "A focused set of materials can bring warmth and coherence. We weigh texture and tone alongside durability, maintenance, and cost.",
    },
];

export const STUDIO_PROCESS: StudioStage[] = [
    {
        number: "01",
        title: "Listen",
        description:
            "We map your goals, routines, priorities, and open questions before settling on a direction.",
    },
    {
        number: "02",
        title: "Read the place",
        description:
            "We document the site's dimensions and conditions, including daylight, access, boundaries, and existing structure.",
    },
    {
        number: "03",
        title: "Explore",
        description:
            "We test a small number of spatial ideas and explain the trade-offs behind each one.",
    },
    {
        number: "04",
        title: "Develop",
        description:
            "The chosen idea becomes a coordinated set of plans, material choices, and details for the agreed scope.",
    },
    {
        number: "05",
        title: "Coordinate",
        description:
            "We keep decisions and design information legible as the project moves into its next stage.",
    },
    {
        number: "06",
        title: "Review",
        description:
            "We check the work against the brief, resolve remaining questions, and document the agreed close-out.",
    },
];

export const STUDIO_METHOD: StudioPrinciple[] = [
    {
        eyebrow: "01 / CLIMATE",
        title: "Follow the daylight",
        description:
            "Track where direct sun falls and use openings, shade, and room placement to make light more comfortable through the day.",
    },
    {
        eyebrow: "02 / MOVEMENT",
        title: "Keep routes intuitive",
        description:
            "Give entrances, shared rooms, and quieter corners a natural order so moving through the space feels effortless.",
    },
    {
        eyebrow: "03 / COMFORT",
        title: "Design for the senses",
        description:
            "Bring together touch, acoustics, temperature, and visual calm rather than relying on appearance alone.",
    },
    {
        eyebrow: "04 / DELIVERY",
        title: "Make decisions legible",
        description:
            "Use clear drawings and timely conversations to help everyone understand what has been decided and what remains open.",
    },
];

export const STUDIO_COLLABORATION_ROLES: StudioCollaborationRole[] = [
    {
        number: "01",
        title: "Design direction",
        description:
            "Shapes the brief into an architectural or interior concept that can be discussed, tested, and refined.",
        responsibilities: [
            "Clarify the goals and boundaries of the brief",
            "Explore layouts, massing, and material direction",
            "Explain design options and their practical effects",
        ],
        approach:
            "Make each proposal understandable before asking for a decision.",
        focus: "A distinct idea grounded in the brief and the place.",
    },
    {
        number: "02",
        title: "Project coordination",
        description:
            "Keeps communication, documentation, and next steps aligned with the agreed project scope.",
        responsibilities: [
            "Record decisions and outstanding questions",
            "Coordinate drawings and information between contributors",
            "Keep the work sequence visible to the client",
        ],
        approach:
            "Use clear updates to reduce uncertainty as work develops.",
        focus: "Continuity between conversations and project information.",
    },
    {
        number: "03",
        title: "Site collaborators",
        description:
            "Craftspeople and technical partners bring specialist knowledge to the parts of a project they undertake.",
        responsibilities: [
            "Share trade-specific input when it is needed",
            "Review site conditions against project information",
            "Raise practical questions before work proceeds",
        ],
        approach:
            "Respect the experience of the people who make and maintain a space.",
        focus: "Thoughtful collaboration within each project's scope.",
    },
];
