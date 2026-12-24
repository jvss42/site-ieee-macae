export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  linkedin?: string;
}

export const ABOUT_CONTENT = {
  mission:
    "Promover formação técnica, pesquisa aplicada e colaboração estudantil em engenharia e tecnologia no IFF Macaé.",
  vision:
    "Consolidar o capítulo como referência regional em projetos reais, eventos abertos e impacto comunitário.",
  pillars: [
    "Excelência técnica e aprendizado prático",
    "Ética, documentação e trabalho em equipe",
    "Integração entre graduação, extensão e mercado",
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "membro-1",
    name: "A definir com a diretoria",
    role: "Presidência / Coordenação",
    bio: "Espaço reservado para biografia curta e foto oficial.",
  },
];
