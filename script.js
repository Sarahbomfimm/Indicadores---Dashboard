// Dados dos indicadores baseados na planilha INDICADORES 2025
const indicadoresData = {
    departments: [
        {
            id: 1,
            name: "Departamento Manutenção",
            responsible: "Mauricio",
            icon: "fas fa-tools",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 5,
                novembro: 5,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 1,
                    name: "Número de avarias que originou reclamação por parte dos clientes",
                    responsible: "Recepção",
                    objetivo: "≤10",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: 0, pondering: "5%" },
                    novembro: { resultado: 0, pondering: "5%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 2,
                    name: "Número de horas de manutenção preventiva realizada dentro do prazo",
                    responsible: "Manut.",
                    objetivo: "≥60",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 3,
                    name: "Número de horas de manutenção corretiva",
                    responsible: "Manut.",
                    objetivo: "≤30",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 4,
                    name: "Custo total direto de manutenção (FSE)",
                    responsible: "Controller",
                    objetivo: "≤2500 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: "37593,08", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 5,
                    name: "Tempo médio entre falhas (dias) - máquinas",
                    responsible: "Manut.",
                    objetivo: "≥30",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 6,
                    name: "Perda de tempo em produção devido a avarias (horas)",
                    responsible: "Manut.",
                    objetivo: "≤24",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 7,
                    name: "Avaliação da eficácia das auditorias de qualidade ao sistema de manutenção",
                    responsible: "Qualidade",
                    objetivo: "≥70%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 8,
                    name: "Redução custo de energia",
                    responsible: "Kelen/RH",
                    objetivo: "≤34000 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "38967,13", pondering: "0" },
                    novembro: { resultado: "53880,07", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 9,
                    name: "Redução do consumo de água (BRK)",
                    responsible: "Controller",
                    objetivo: "≤720 m³",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "575", pondering: "1" },
                    novembro: { resultado: "480", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 2,
            name: "Departamento Controller",
            responsible: "Kissinger",
            icon: "fas fa-coins",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 40,
                novembro: 15,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 10,
                    name: "Preço de venda vs preço custo (R$) do apartamento",
                    responsible: "Controller",
                    objetivo: "≥100 R$",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "128,88", pondering: "1", perc: "40%" },
                    novembro: { resultado: "117,19", pondering: "1", perc: "15%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 11,
                    name: "Preço de venda vs preço custo (R$) por hóspede",
                    responsible: "Controller",
                    objetivo: "<150 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "52,83", pondering: "1" },
                    novembro: { resultado: "233,01", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 12,
                    name: "Lucro / nº de quartos (134+54)",
                    responsible: "Controller",
                    objetivo: "≥3150 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "3021", pondering: "0" },
                    novembro: { resultado: "2509,41", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 13,
                    name: "Lucro/nº de hóspedes (PP E PE)",
                    responsible: "Controller",
                    objetivo: "≥60 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "53,53", pondering: "0" },
                    novembro: { resultado: "43,57", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 14,
                    name: "Despesas fixas vs faturação (%)",
                    responsible: "Controller",
                    objetivo: "≤20%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "41%", pondering: "0" },
                    novembro: { resultado: "46%", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 15,
                    name: "Despesas variáveis vs faturação (%)",
                    responsible: "Controller",
                    objetivo: "≤17%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "24%", pondering: "0" },
                    novembro: { resultado: "20%", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 3,
            name: "Departamento Qualidade",
            responsible: "Kissinger",
            icon: "fas fa-star",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 30,
                novembro: 30,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 16,
                    name: "% da avaliação do cliente final (NPS)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥95%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "70%", pondering: "0", perc: "30%" },
                    novembro: { resultado: 0, pondering: "0", perc: "30%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 17,
                    name: "Perdas do café da manhã (kg)",
                    responsible: "Osias",
                    objetivo: "≤2 kg",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "29.270", pondering: "0" },
                    novembro: { resultado: "17396", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 18,
                    name: "Nº Auditorias realizadas no mês aos outros departamentos",
                    responsible: "Qualidade",
                    objetivo: "≥4",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "0", pondering: "0" },
                    novembro: { resultado: "0", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 19,
                    name: "% Nº não conformidade detectada em auditoria",
                    responsible: "Qualidade",
                    objetivo: "≤90%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 20,
                    name: "Número de reclamações do cliente final",
                    responsible: "Recepção",
                    objetivo: "≤200",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "1", pondering: "1" },
                    novembro: { resultado: "5", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 21,
                    name: "Número reclamações em plataformas",
                    responsible: "Marketing",
                    objetivo: "≤300",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "14", pondering: "1" },
                    novembro: { resultado: "7", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 22,
                    name: "Índice de Reclamações Resolvidas (%)",
                    responsible: "Controller",
                    objetivo: "≥97%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 4,
            name: "Departamento Comercial",
            responsible: "Bernardino",
            icon: "fas fa-handshake",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 10,
                novembro: 0,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 23,
                    name: "Taxa de Conversão segmento (PARTICULAR)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥35%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: 0, pondering: "0", perc: "10%" },
                    novembro: { resultado: 0, pondering: "0", perc: "0%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 28,
                    name: "Ticket Médio (R$) segmento PARTICULAR (express)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥290 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "307,73", pondering: "1" },
                    novembro: { resultado: "227,24", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 29,
                    name: "Ticket Médio (R$) segmento PARTICULAR (praia)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥330 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "404,35", pondering: "1" },
                    novembro: { resultado: "336,2", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 31,
                    name: "Taxa de Cancelamento (%) / Taxa de No-Show",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥60%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "35%", pondering: "0" },
                    novembro: { resultado: "33%", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 5,
            name: "Marketing",
            responsible: "Bernardino",
            icon: "fas fa-bullhorn",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 0,
                novembro: 15,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 32,
                    name: "Taxa de Conversão de Leads (%) (SITE, TRÁFEGO PAGO, ASKSUITS, EVENTOS)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥26%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: 0, pondering: "0", perc: "0%" },
                    novembro: { resultado: 0, pondering: "0", perc: "15%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 33,
                    name: "Engajamento em Redes Sociais (%) (Instagram, site, booking)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥40%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: "12%", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 34,
                    name: "Custo por Lead (CPL)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≤15 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: "1,32", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 35,
                    name: "Alcance das Campanhas Digitais",
                    responsible: "Qualidade Weslley",
                    objetivo: "≤4000 pess.",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "49911", pondering: "0" },
                    novembro: { resultado: "206590", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 6,
            name: "Departamento Hospedagem",
            responsible: "Silvio",
            icon: "fas fa-hotel",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 0,
                novembro: 0,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 39,
                    name: "NPS Atendimento",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥98%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: 0, pondering: "0", perc: "0%" },
                    novembro: { resultado: 0, pondering: "0", perc: "0%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 40,
                    name: "Quantidade de Upgrades vendidos",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥30",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "17", pondering: "0" },
                    novembro: { resultado: "4", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 41,
                    name: "Venda Late Check-out/early check in (express)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥280 ações",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "2", pondering: "0" },
                    novembro: { resultado: "1", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 42,
                    name: "Venda Late Check-out/early check in (praia)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥520 ações",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "7", pondering: "0" },
                    novembro: { resultado: "1", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 43,
                    name: "Venda Balcão (express)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥25",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "16", pondering: "0" },
                    novembro: { resultado: "16", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 44,
                    name: "Venda Balcão (praia)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≥35",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "13", pondering: "0" },
                    novembro: { resultado: "16", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 7,
            name: "Departamento Governança",
            responsible: "Gleide",
            icon: "fas fa-broom",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 27,
                novembro: 5,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 45,
                    name: "% Conformidade Inspeções",
                    responsible: "Governança",
                    objetivo: "≥96%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: 0, pondering: "0", perc: "27%" },
                    novembro: { resultado: 0, pondering: "0", perc: "5%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 49,
                    name: "Custo Operacional por Quarto/hóspede",
                    responsible: "Controller",
                    objetivo: "≤55,00 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "36,73", pondering: "1" },
                    novembro: { resultado: "102,89", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 50,
                    name: "Consumo de Amenities por Hóspede",
                    responsible: "Controller",
                    objetivo: "≤2,00 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "0,38", pondering: "1" },
                    novembro: { resultado: "0,27", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 8,
            name: "Departamento Lavanderia",
            responsible: "Gleide",
            icon: "fas fa-tshirt",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 40,
                novembro: 60,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 52,
                    name: "Kg de Roupa Lavada por dia",
                    responsible: "Lavandaria/Rogerio",
                    objetivo: "≥900 Kg",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "778", pondering: "0", perc: "40%" },
                    novembro: { resultado: "464", pondering: "0", perc: "60%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 53,
                    name: "% de peças sujeitas a Retrabalho",
                    responsible: "Lavandaria",
                    objetivo: "≤6%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "4%", pondering: "1" },
                    novembro: { resultado: "6%", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 54,
                    name: "Nº de peças por Perda/danos de Enxoval",
                    responsible: "Lavandaria/Controller",
                    objetivo: "≤30",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: "4", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 55,
                    name: "Custo de Lavagem por Kg (R$)",
                    responsible: "Controller/Rogerio",
                    objetivo: "≤R$ 1,10 Kg",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "0,54", pondering: "1" },
                    novembro: { resultado: "0,59", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 9,
            name: "Departamento Alimentos e Bebidas",
            responsible: "Elcimar",
            icon: "fas fa-utensils",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 30,
                novembro: 30,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 58,
                    name: "Ticket Médio por cliente",
                    responsible: "Controller",
                    objetivo: "≥12 R$",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "7,32", pondering: "0", perc: "30%" },
                    novembro: { resultado: "7,22", pondering: "0", perc: "30%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 59,
                    name: "kg Desperdício (mês)",
                    responsible: "Osias/Controller",
                    objetivo: "≤10 Kg",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "29.270", pondering: "0" },
                    novembro: { resultado: "17396", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 61,
                    name: "CMV (Custo Mercadoria Vendida)",
                    responsible: "Controller",
                    objetivo: "≤35%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "49%", pondering: "1" },
                    novembro: { resultado: "41%", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 62,
                    name: "Produtividade da Equipe (valor arrecadado/colaborador)",
                    responsible: "Controller",
                    objetivo: "≥2500",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "2436,4", pondering: "0" },
                    novembro: { resultado: "2473,43", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 10,
            name: "Departamento A&B / Café da Manhã",
            responsible: "Leonardo",
            icon: "fas fa-coffee",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 0,
                novembro: 0,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 63,
                    name: "Custo por Hóspede (R$/pax)",
                    responsible: "Controller",
                    objetivo: "≤7,5 R$",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "4,31", pondering: "0", perc: "0%" },
                    novembro: { resultado: "5,46", pondering: "0", perc: "0%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 65,
                    name: "kg Desperdício",
                    responsible: "Osias/Controller",
                    objetivo: "≤2 Kg",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: "17396", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 66,
                    name: "Produtividade da Equipe (hóspedes/colab)",
                    responsible: "Controller",
                    objetivo: "≥20 hosp./colab.",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "332,73", pondering: "0" },
                    novembro: { resultado: "342,52", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 11,
            name: "Departamento Recursos Humanos",
            responsible: "Kelen",
            icon: "fas fa-users",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 70,
                novembro: 70,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 67,
                    name: "Turnover (%)",
                    responsible: "RH",
                    objetivo: "<6%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "2%", pondering: "1", perc: "70%" },
                    novembro: { resultado: "3%", pondering: "1", perc: "70%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 68,
                    name: "Absenteísmo (%)",
                    responsible: "RH",
                    objetivo: "<3%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "2%", pondering: "1" },
                    novembro: { resultado: "1%", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 69,
                    name: "Treinamentos (Realizado vs Previsto)",
                    responsible: "RH",
                    objetivo: "≥10/mês",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "3", pondering: "0" },
                    novembro: { resultado: "2", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 70,
                    name: "Custo por Colaborador",
                    responsible: "RH",
                    objetivo: "≤2880",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "2508", pondering: "1" },
                    novembro: { resultado: "2664,51", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 71,
                    name: "Clima Organizacional",
                    responsible: "RH",
                    objetivo: "≥95%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "0%", pondering: "0" },
                    novembro: { resultado: "0%", pondering: "0" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        },
        {
            id: 12,
            name: "Departamento Compras e Suprimentos",
            responsible: "Albertino",
            icon: "fas fa-box",
            scores: {
                agosto: 0,
                setembro: 0,
                outubro: 65,
                novembro: 65,
                dezembro: 0
            },
            indicators: [
                {
                    pos: 72,
                    name: "Acuracidade de Inventário",
                    responsible: "Controller",
                    objetivo: "≥96%",
                    agosto: { resultado: 0, pondering: "0%" },
                    setembro: { resultado: 0, pondering: "0%" },
                    outubro: { resultado: "98%", pondering: "1", perc: "65%" },
                    novembro: { resultado: "98%", pondering: "1", perc: "65%" },
                    dezembro: { resultado: 0, pondering: "0%" }
                },
                {
                    pos: 73,
                    name: "Nº Compras Emergenciais",
                    responsible: "Controller",
                    objetivo: "≤10",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "5", pondering: "1" },
                    novembro: { resultado: "4", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 74,
                    name: "Custo de Armazenagem",
                    responsible: "Controller",
                    objetivo: "≤350000 R$",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "271544,38", pondering: "1" },
                    novembro: { resultado: "260791", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 75,
                    name: "Perdas e Desperdícios (% do estoque)",
                    responsible: "Controller",
                    objetivo: "≤3%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "0%", pondering: "1" },
                    novembro: { resultado: "1%", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 76,
                    name: "Tempo médio de pagamento",
                    responsible: "Controller",
                    objetivo: "≥20 DIAS",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 77,
                    name: "Saving de Compras",
                    responsible: "Compras",
                    objetivo: "≥5%",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: 0, pondering: "" },
                    novembro: { resultado: 0, pondering: "" },
                    dezembro: { resultado: 0, pondering: "" }
                },
                {
                    pos: 78,
                    name: "Giro de Estoque (dias)",
                    responsible: "Qualidade Weslley",
                    objetivo: "≤12 dias",
                    agosto: { resultado: 0, pondering: "" },
                    setembro: { resultado: 0, pondering: "" },
                    outubro: { resultado: "5", pondering: "1" },
                    novembro: { resultado: "4,3", pondering: "1" },
                    dezembro: { resultado: 0, pondering: "" }
                }
            ]
        }
    ]
};

// Função para determinar o status de performance
function getPerformanceStatus(score) {
    if (score === 0) return { class: 'score-mau', text: 'Mau' };
    if (score < 50) return { class: 'score-mau', text: 'Mau' };
    if (score >= 50 && score < 75) return { class: 'score-razoavel', text: 'Razoável' };
    return { class: 'score-bom', text: 'Bom' };
}

// Função para verificar se o resultado atingiu o objetivo
function checkObjectiveAchieved(resultado, pondering) {
    if (!resultado || resultado === 0 || resultado === "0") return 'result-pending';
    if (pondering === "1") return 'result-achieved';
    if (pondering === "0") return 'result-not-achieved';
    return 'result-pending';
}

// Função para renderizar os departamentos
function renderDepartments(filterMonth = 'all') {
    const container = document.getElementById('departmentsContainer');
    container.innerHTML = '';

    indicadoresData.departments.forEach(dept => {
        const deptDiv = document.createElement('div');
        deptDiv.className = 'department';

        // Calcular score do mês selecionado
        let displayScore = 0;
        if (filterMonth === 'all') {
            // Mostrar média de todos os meses
            const scores = Object.values(dept.scores);
            displayScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        } else {
            displayScore = dept.scores[filterMonth] || 0;
        }

        const perfStatus = getPerformanceStatus(displayScore);

        deptDiv.innerHTML = `
            <div class="department-header">
                <div class="department-title">
                    <div class="department-icon"><i class="${dept.icon}"></i></div>
                    <div>
                        <h2>${dept.name}</h2>
                        <p style="color: #64748b; font-size: 0.9em; font-weight: 500;">Responsável: ${dept.responsible}</p>
                    </div>
                </div>
                <div class="department-score">
                    <span class="score-label">Performance:</span>
                    <span class="score-value ${perfStatus.class}">${displayScore}%</span>
                </div>
            </div>

            <table class="indicators-table">
                <thead>
                    <tr>
                        <th style="width: 5%;">Pos.</th>
                        <th style="width: 35%;">Indicador</th>
                        <th style="width: 15%;">Responsável</th>
                        <th style="width: 10%;">Objetivo</th>
                        ${filterMonth === 'all' ? `
                            <th class="month-column month-header">Agosto</th>
                            <th class="month-column month-header">Setembro</th>
                            <th class="month-column month-header">Outubro</th>
                            <th class="month-column month-header">Novembro</th>
                            <th class="month-column month-header">Dezembro</th>
                        ` : `
                            <th class="month-column month-header">Resultado</th>
                            <th class="month-column month-header">Ponderação</th>
                        `}
                    </tr>
                </thead>
                <tbody>
                    ${dept.indicators.map(ind => `
                        <tr>
                            <td style="text-align: center; font-weight: bold;">${ind.pos}</td>
                            <td class="indicator-name">${ind.name}</td>
                            <td class="indicator-responsible">${ind.responsible}</td>
                            <td class="indicator-objective">${ind.objetivo}</td>
                            ${filterMonth === 'all' ? `
                                <td class="month-column">
                                    <div class="metric-value">${ind.agosto.resultado || '-'}</div>
                                    ${ind.agosto.pondering ? `<div class="pondering">(${ind.agosto.pondering})</div>` : ''}
                                </td>
                                <td class="month-column">
                                    <div class="metric-value">${ind.setembro.resultado || '-'}</div>
                                    ${ind.setembro.pondering ? `<div class="pondering">(${ind.setembro.pondering})</div>` : ''}
                                </td>
                                <td class="month-column">
                                    <div class="metric-value">${ind.outubro.resultado || '-'}</div>
                                    ${ind.outubro.pondering ? `<div class="pondering">(${ind.outubro.pondering})</div>` : ''}
                                </td>
                                <td class="month-column">
                                    <div class="metric-value">${ind.novembro.resultado || '-'}</div>
                                    ${ind.novembro.pondering ? `<div class="pondering">(${ind.novembro.pondering})</div>` : ''}
                                </td>
                                <td class="month-column">
                                    <div class="metric-value">${ind.dezembro.resultado || '-'}</div>
                                    ${ind.dezembro.pondering ? `<div class="pondering">(${ind.dezembro.pondering})</div>` : ''}
                                </td>
                            ` : `
                                <td class="month-column">
                                    <span class="result-badge ${checkObjectiveAchieved(ind[filterMonth].resultado, ind[filterMonth].pondering)}">
                                        ${ind[filterMonth].resultado || 'Sem dados'}
                                    </span>
                                </td>
                                <td class="month-column">
                                    <div class="pondering">${ind[filterMonth].pondering || '-'}</div>
                                    ${ind[filterMonth].perc ? `<div style="color: #805ad5; font-size: 0.9em;">(${ind[filterMonth].perc})</div>` : ''}
                                </td>
                            `}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        container.appendChild(deptDiv);
    });

    // Adicionar legenda de performance
    const legend = document.createElement('div');
    legend.className = 'performance-legend';
    legend.innerHTML = `
        <div class="legend-item">
            <div class="legend-color legend-mau"></div>
            <span>Mau (0%-49%)</span>
        </div>
        <div class="legend-item">
            <div class="legend-color legend-razoavel"></div>
            <span>Razoável (50%-74%)</span>
        </div>
        <div class="legend-item">
            <div class="legend-color legend-bom"></div>
            <span>Bom (75%-100%)</span>
        </div>
    `;
    container.appendChild(legend);
}

// Event listeners para os filtros
document.addEventListener('DOMContentLoaded', () => {
    renderDepartments();

    // Novos filtros de cards modernos
    const filterCards = document.querySelectorAll('.filter-card');
    const currentViewValue = document.querySelector('.view-value');

    // Mapeamento de nomes de meses
    const monthNames = {
        'all': 'Visão Geral - Todos os Meses',
        'agosto': 'Agosto - Mês 8',
        'setembro': 'Setembro - Mês 9',
        'outubro': 'Outubro - Mês 10',
        'novembro': 'Novembro - Mês 11',
        'dezembro': 'Dezembro - Mês 12'
    };

    filterCards.forEach(card => {
        card.addEventListener('click', (e) => {
            filterCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            const month = card.getAttribute('data-month');

            // Atualizar visualização atual
            currentViewValue.textContent = monthNames[month];

            // Renderizar departamentos
            renderDepartments(month);

            // Scroll suave para os departamentos
            document.getElementById('departmentsContainer').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Funcionalidade do modal de ajuda
    const helpBtn = document.getElementById('helpBtn');
    const helpModal = document.getElementById('helpModal');
    const closeModal = document.getElementById('closeModal');

    helpBtn.addEventListener('click', () => {
        helpModal.classList.add('show');
    });

    closeModal.addEventListener('click', () => {
        helpModal.classList.remove('show');
    });

    // Fechar modal clicando fora
    window.addEventListener('click', (e) => {
        if (e.target === helpModal) {
            helpModal.classList.remove('show');
        }
    });

    // Fechar modal com tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && helpModal.classList.contains('show')) {
            helpModal.classList.remove('show');
        }
    });
});
