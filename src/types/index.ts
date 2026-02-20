import { LucideIcon } from "lucide-react";

export interface Service {
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
}

export interface DetailedService {
    icon: LucideIcon;
    title: string;
    desc: string;
    timeline: string;
    price: string;
}

export interface Differentiator {
    title: string;
    description: string;
}

export interface ProcessStep {
    num: string;
    icon: LucideIcon;
    title: string;
    description: string;
}

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    photo: string;
}

export interface FAQ {
    q: string;
    a: string;
}

export interface Project {
    image: string;
    category: string;
    title: string;
    description?: string;
    challenge?: string;
    solution?: string;
    result?: string;
    tech?: string[];
    link?: string;
}

export interface NavLink {
    label: string;
    path: string;
}
