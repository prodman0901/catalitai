import {
  BrainCircuit, Code2, Smartphone, Rocket, Workflow, Landmark, Banknote, HeartPulse, GraduationCap,
  ShoppingBag, Factory, Truck, Building2, Lightbulb, Briefcase, Search, Compass, PenTool, Hammer,
  TrendingUp, Building, Network, Handshake, type LucideIcon,
} from 'lucide-react'

const MAP: Record<string, LucideIcon> = {
  BrainCircuit, Code2, Smartphone, Rocket, Workflow, Landmark, Banknote, HeartPulse, GraduationCap,
  ShoppingBag, Factory, Truck, Building2, Lightbulb, Briefcase, Search, Compass, PenTool, Hammer,
  TrendingUp, Building, Network, Handshake,
}
export const icon = (name: string): LucideIcon => MAP[name] ?? Code2
