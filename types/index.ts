export type Competition = {
    slug: string;
    title: string;
    code: string;
    category: string;
    tagline: string;
    description: string;
    date: string;
    shortDate: string;
    venue: string;
    teamSize: string;
    fee: string;
    prize: string;
    deadline: string;
    status:
        | "Registration open"
        | "Registration will be open"
        | "Abstracts open";
    accent: string;
    registrationLink: string;
    rulebook: string;
    rounds: string[];
    rules: string[];
    criteria: string[];
    contact: {
        name: string;
        phone: string;
    };
    posterImage?: string | null;
};

export type Faq = {
    q: string;
    a: string;
};

export type GalleryItem = {
    title: string;
    tag: string;
    gradient: string;
};

export type ResultEntry = {
    event: string;
    positions: [position: string, winner: string][];
};

export type ScheduleDay = {
    day: string;
    date: string;
    items: [time: string, title: string, venue: string][];
};

export type Sponsor = {
    name: string;
    tier: string;
    mark: string;
};

export type Announcement = {
    date: string;
    title: string;
    body: string;
};

export type FestEvent = {
    title: string;
    type: "Ceremony" | "Keynote" | "Talk" | "Panel" | "Workshop";
    day: "DAY 01" | "DAY 02" | "DAY 03";
    time: string;
    venue: string;
    speaker: string;
    role: string;
    description: string;
};

export type AboutContent = {
    intro: string[];
    pillars: {
        title: string;
        copy: string;
    }[];
};
