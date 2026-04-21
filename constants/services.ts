import { Feather } from "@expo/vector-icons";
import { ComponentProps } from "react";

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  phone: string;
  icon: ComponentProps<typeof Feather>["name"];
};

export const services: Service[] = [
  {
    id: "1",
    name: "Limpeza Brilho Puro",
    category: "CUIDADOS COM A CASA",
    description:
      "Serviços de limpeza residencial ecológicos. Utilizamos produtos não tóxicos para manter sua família segura.",
    phone: "(555) 012-3456",
    icon: "home",
  },
  {
    id: "2",
    name: "Encanamento Modern Fix",
    category: "MANUTENÇÃO",
    description:
      "Serviços de encanamento de emergência 24/7 e instalações de sistemas inteligentes de detecção de vazamentos.",
    phone: "(555) 098-7654",
    icon: "tool",
  },
  {
    id: "3",
    name: "Suporte Técnico Urbano",
    category: "TECNOLOGIA",
    description:
      "Reparo de computadores no local, otimização de Wi-Fi e configuração de dispositivos inteligentes para seu escritório em casa.",
    phone: "(555) 443-2211",
    icon: "monitor",
  },
  {
    id: "4",
    name: "Urban Tech Support",
    category: "TECHNOLOGY",
    description:
      "On-site computer repair, Wi-Fi optimization, and smart device setup for your home office.",
    phone: "(555) 222-1111",
    icon: "cpu",
  },
];
