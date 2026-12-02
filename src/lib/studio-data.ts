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

export interface StudioCollaborationPillar {
    number: string;
    title: string;
    description: string;
    responsibilities: string[];
    approach: string;
    focus: string;
}

export const STUDIO_INFO = {
    displayName: "SkyOzark",
    tagline: "Architectural concepts, spatial design, and visual exploration.",
    description:
        "SkyOzark is an emerging architectural design identity and portfolio for exploring space, light, and material. Its concept studies consider how thoughtful planning can support everyday life; they do not represent an established practice or completed commissions.",
};

export const SERVICE_PILLARS = [
    {
        id: "architecture",
        title: "Architecture",
        href: "/services/architecture",
        icon: "compass",
        description:
            "Concept studies can examine a site's light, privacy, movement, and edges to test an architectural direction suited to its context.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "interior-design",
        title: "Interior Design",
        href: "/services/interior-design",
        icon: "sofa",
        description:
            "Interior explorations consider how layout, daylight, surfaces, and storage could support daily routines as well as comfort and upkeep.",
        image: "/images/interior-living.webp",
    },
    {
        id: "construction",
        title: "Project Coordination",
        href: "/services/construction",
        icon: "building",
        description:
            "Coordination studies consider how drawings, decisions, and project questions might stay legible across a design process; they do not imply construction management.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "renovation",
        title: "Renovation",
        href: "/services/renovation",
        icon: "hammer",
        description:
            "Existing-space studies can test ways to improve use and movement while retaining qualities that give a place its character.",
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
            "Early massing and layout studies can compare possible directions against a brief and the character of a site.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "space-planning",
        title: "Space Planning",
        href: "/services/space-planning",
        icon: "ruler",
        description:
            "Concept plans can test room proportions, connections, storage, and circulation before a direction is developed further.",
        image: "/images/interior-living.webp",
    },
    {
        id: "residential-interiors",
        title: "Home Interiors",
        href: "/services/residential-interiors",
        icon: "sofa",
        description:
            "Interior concepts can respond to household routines, desired atmosphere, and practical needs without implying a commissioned design.",
        image: "/images/interior-living.webp",
    },
    {
        id: "commercial-interiors",
        title: "Workplace Interiors",
        href: "/services/commercial-interiors",
        icon: "building",
        description:
            "Workplace studies can consider how shared rooms, focused work areas, and quieter corners relate within a plan.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "budget-planning",
        title: "Scope & Cost Priorities",
        href: "/services/budget-planning",
        icon: "building",
        description:
            "A design exploration can clarify priorities and identify choices that would need cost review by appropriately appointed professionals.",
        image: "/images/interior-kitchen.webp",
    },
    {
        id: "material-selection",
        title: "Material Studies",
        href: "/services/material-selection",
        icon: "sofa",
        description:
            "Material studies can compare appearance, texture, maintenance, and how finishes relate across a room.",
        image: "/images/interior-kitchen.webp",
    },
    {
        id: "execution-coordination",
        title: "Design Coordination",
        href: "/services/execution-coordination",
        icon: "building",
        description:
            "Conceptual coordination can make design decisions and open questions easier to follow within an agreed scope.",
        image: "/images/studio-hero.webp",
    },
    {
        id: "client-guidance",
        title: "Design Conversations",
        href: "/services/client-guidance",
        icon: "sofa",
        description:
            "A future design conversation could compare options and record the choices that would guide later development.",
        image: "/images/interior-living.webp",
    },
    {
        id: "urban-planning",
        title: "Site Framework Studies",
        href: "/services/urban-planning",
        icon: "compass",
        description:
            "Site framework studies can map how access, open space, building edges, and movement relate across a larger place.",
        image: "/images/landscape-residence.webp",
    },
    {
        id: "sustainable-design",
        title: "Climate & Comfort Studies",
        href: "/services/sustainable-design",
        icon: "hammer",
        description:
            "Concept studies can examine how shade, orientation, ventilation, and material choices might influence comfort in a specific setting.",
        image: "/images/modern-villa.webp",
    },
    {
        id: "consultation",
        title: "Initial Consultation",
        href: "/services/consultation",
        icon: "sofa",
        description:
            "An introductory conversation could outline a place, the questions behind an idea, and possible next steps; availability and scope are not established.",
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
        category: "Architectural concept study · AI-generated visualisation",
        image: "/images/modern-villa.webp",
        alt: "AI-generated concept visualisation of a courtyard home with planted edges",
        description:
            "A courtyard is treated as an organising space, bringing daylight into adjoining rooms and setting up a gradual transition from sheltered interior to garden.",
    },
    {
        slug: "a-study-in-warmth",
        title: "Quiet Morning",
        category: "Interior concept study · AI-generated visualisation",
        image: "/images/interior-kitchen.webp",
        alt: "AI-generated concept visualisation of a calm kitchen interior",
        description:
            "A domestic interior study considers a clear work surface, changing daylight, the visual character of surfaces, and a threshold between daily life indoors and out.",
    },
    {
        slug: "modern-workspaces",
        title: "Open Frame",
        category: "Architectural concept study · AI-generated visualisation",
        image: "/images/studio-hero.webp",
        alt: "AI-generated concept visualisation of an open modern building",
        description:
            "An exploration of framed openings and spatial continuity, considering how structure, sightlines, and landscape might shape movement and pause.",
    },
];

export const STUDIO_PILLARS: StudioPillar[] = [
    {
        value: "01",
        label: "Start with the site",
        detail:         "Notice light, boundaries, and context",
    },
    {
        value: "02",
        label: "Make room to live",
        detail:         "Consider how routines shape a plan",
    },
    {
        value: "03",
        label: "Choose with care",
        detail:         "Weigh material, use, and upkeep",
    },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
    {
        eyebrow: "01 / PLACE",
        title: "Begin with what is there",
        description:
            "Concept work begins by observing sun, street, existing trees, neighbouring edges, and the qualities a design might retain.",
    },
    {
        eyebrow: "02 / USE",
        title: "Let the day shape the plan",
        description:
            "A useful plan accounts for arrival, gathering, rest, work, storage, and the routes between them.",
    },
    {
        eyebrow: "03 / MATERIAL",
        title: "Build a quieter palette",
        description:
            "Material studies weigh texture and tone alongside durability, maintenance, and cost, without treating concept imagery as a specification.",
    },
];

export const STUDIO_PROCESS: StudioStage[] = [
    {
        number: "01",
        title: "Listen",
        description:
            "Clarify the brief, routines, priorities, and unanswered questions before comparing possible directions.",
    },
    {
        number: "02",
        title: "Read the place",
        description:
            "Review available site information, including dimensions, daylight, access, boundaries, and existing structure; verify conditions before design decisions.",
    },
    {
        number: "03",
        title: "Explore",
        description:
            "Compare a small set of spatial ideas and make the trade-offs behind each direction clear.",
    },
    {
        number: "04",
        title: "Develop",
        description:
            "Develop a selected concept into a more resolved spatial proposal, with the level of detail defined by an agreed future scope.",
    },
    {
        number: "05",
        title: "Coordinate",
        description:
            "Keep decisions and design information legible as a proposal is reviewed or passed to appropriately appointed professionals.",
    },
    {
        number: "06",
        title: "Review",
        description:
            "Review a proposal against the brief, note open questions, and identify what further expertise or development would be needed.",
    },
];

export const STUDIO_METHOD: StudioPrinciple[] = [
    {
        eyebrow: "01 / CLIMATE",
        title: "Follow the daylight",
        description:
            "Study where direct sun falls and how openings, shade, and room placement could shape daylight through the day.",
    },
    {
        eyebrow: "02 / MOVEMENT",
        title: "Keep routes intuitive",
        description:
            "Consider how entrances, shared rooms, and quieter corners connect to make routes through a space easy to read.",
    },
    {
        eyebrow: "03 / COMFORT",
        title: "Design for the senses",
        description:
            "Explore touch, acoustics, temperature, and visual calm alongside appearance.",
    },
    {
        eyebrow: "04 / DELIVERY",
        title: "Make decisions legible",
        description:
            "Use legible drawings and recorded decisions to distinguish what is resolved from what still needs coordination.",
    },
];

export const STUDIO_COLLABORATION_PILLARS: StudioCollaborationPillar[] = [
    {
        number: "01",
        title: "Design Philosophy",
        description:
            "A design point of view gives spatial composition, everyday function, and context equal weight.",
        responsibilities: [
            "Consider how a place is approached and used",
            "Explore light, proportion, and material relationships",
            "Balance visual character with practical needs",
        ],
        approach:
            "Treat each proposal as a question to examine, not a proven solution.",
        focus: "A coherent idea grounded in place and use.",
    },
    {
        number: "02",
        title: "Architectural Collaboration",
        description:
            "Architecture depends on dialogue between the brief, the site, and the relevant disciplines.",
        responsibilities: [
            "Identify where specialist input may be needed",
            "Make assumptions and open questions visible",
            "Respect the agreed role of each contributor",
        ],
        approach:
            "Keep design conversations clear without implying a permanent in-house team.",
        focus: "Useful exchange across relevant disciplines.",
    },
    {
        number: "03",
        title: "Design Development",
        description:
            "A concept can progress through considered alternatives toward a more resolved spatial proposal.",
        responsibilities: [
            "Test layouts, thresholds, and circulation",
            "Refine the relationship of rooms and openings",
            "Record design choices and remaining questions",
        ],
        approach:
            "Let the brief and verified project information guide each iteration.",
        focus: "Clarity from an initial idea to a developed proposal.",
    },
    {
        number: "04",
        title: "Technical Coordination",
        description:
            "Technical questions belong with suitably qualified professionals appointed to the relevant project scope.",
        responsibilities: [
            "Identify interfaces that need technical review",
            "Keep design intent legible in project information",
            "Avoid presenting concept drawings as construction documents",
        ],
        approach:
            "Treat coordination as a requirement to plan for, not an in-house credential.",
        focus: "Clear boundaries between design exploration and technical approval.",
    },
    {
        number: "05",
        title: "Project Consultation",
        description:
            "An initial conversation may help define a design question and whether a future scope is appropriate.",
        responsibilities: [
            "Outline the place and the idea under consideration",
            "Discuss priorities and information still needed",
            "Set expectations before any work is agreed",
        ],
        approach:
            "Describe consultation as a possible future capability, not an established service.",
        focus: "A clear starting point without promising project availability.",
    },
];
