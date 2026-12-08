/* ============================================================
   PLANEJADOR INTELIGENTE DE AULAS - SESC
   Duas modalidades: PILATES e FUNCIONAL.
   Cada exercício tem: n=nome, e=equipamento, f=focos, r=repetições,
   b=respiração, g=regressão, a=ponto de atenção, x=restrições que EXCLUEM,
   v=1 se nível avançado (excluído p/ todos os perfis, exceto Intermediário)
   ============================================================ */

/* ---------- PILATES: equipamentos e exercícios ---------- */
const EQN_P={mat:"Solo (Mat / tatame)",bola:"Bola (suíça ou pequena)",peso:"Pesos leves (halteres)",faixa:"Elástico / Faixa elástica",anel:"Magic Circle (anel)",aparelho:"Aparelhos (Reformer/Cadillac)"};
const EX_P=[
{n:"Gato-Vaca (Cat-Cow)",e:"mat",f:["mob","alo","post"],r:"8 ciclos lentos",b:"Inspire abrindo o peito; expire arredondando a coluna",g:"Reduzir a amplitude ou apoiar-se nos antebraços / sentado na cadeira",a:"Ombros longe das orelhas; mover vértebra a vértebra",x:[]},
{n:"Rotação de coluna sentado (Spine Twist)",e:"mat",f:["mob","post"],r:"6 por lado",b:"Inspire crescendo; expire girando",g:"Sentar em cadeira ou sobre almofada, com amplitude menor",a:"Crescer a coluna antes de girar; quadris estáveis",x:[]},
{n:"Ponte pélvica (Pelvic Curl)",e:"mat",f:["core","mob","post"],r:"8 repetições",b:"Inspire preparando; expire subindo vértebra a vértebra",g:"Subir só até o quadril sair do chão, sem rolar a coluna toda",a:"Não hiperestender a lombar; costelas fechadas",x:["gest"]},
{n:"Dead Bug (pernas de mesa alternadas)",e:"mat",f:["core"],r:"8 por lado",b:"Expire ao estender a perna; inspire ao voltar",g:"Apenas tocar o calcanhar no chão, com joelhos dobrados",a:"Lombar estável, sem arquear",x:["gest"]},
{n:"Quatro apoios com braço e perna opostos (Bird-Dog)",e:"mat",f:["core","eq","post"],r:"6 por lado",b:"Expire ao estender; inspire ao retornar",g:"Estender só o braço ou só a perna",a:"Pelve nivelada; pescoço alinhado",x:["equil"]},
{n:"Concha (Clam)",e:"mat",f:["core","post"],r:"10 por lado",b:"Expire ao abrir o joelho",g:"Menor amplitude, com apoio de almofada sob a cabeça",a:"Quadril não rola para trás",x:[]},
{n:"Equilíbrio unipodal com apoio",e:"mat",f:["eq","post"],r:"30 segundos por perna",b:"Respiração contínua e calma, sem prender o ar",g:"Mão na parede ou na cadeira; ponta do pé tocando o chão",a:"Pelve nivelada; olhar fixo em um ponto",x:[]},
{n:"Elevação de calcanhares (Relevé) com apoio",e:"mat",f:["eq","post"],r:"10 repetições",b:"Expire subindo; inspire descendo",g:"Segurar na parede com as duas mãos",a:"Peso distribuído entre os dedos; tornozelos alinhados",x:[]},
{n:"Rolamento (Roll-Up)",e:"mat",f:["core","alo","mob"],r:"6 repetições",b:"Inspire preparando; expire enrolando",g:"Meio rolamento com mãos nas coxas, joelhos dobrados",a:"Sem puxar o pescoço; movimento controlado",x:["lomb","cerv","hiper","gest","osteo"],v:1},
{n:"Teaser",e:"mat",f:["core"],r:"5 repetições",b:"Inspire preparando; expire subindo",g:"Manter os joelhos dobrados e as mãos atrás das coxas",a:"Coluna longa, sem tombar para trás",x:["lomb","cerv","hiper","gest","equil","osteo"],v:1},
{n:"Alongamento de uma perna (Single Leg Stretch)",e:"mat",f:["core"],r:"8 por lado",b:"Expire ao trocar a perna",g:"Cabeça apoiada no chão",a:"Lombar firme no tatame",x:["cerv","gest","lomb","osteo"]},
{n:"Alongamento de posterior com faixa",e:"faixa",f:["alo","mob"],r:"30 segundos por perna",b:"Inspire longo; expire soltando a perna",g:"Joelho dobrado e faixa mais baixa na perna",a:"Lombar neutra; ombros relaxados",x:[]},
{n:"Remada com faixa sentado",e:"faixa",f:["post","core"],r:"10 repetições",b:"Expire puxando; inspire voltando",g:"Faixa mais leve ou sentado em cadeira",a:"Escápulas para baixo; peito aberto",x:[]},
{n:"Abertura de peito com faixa (Pull Apart)",e:"faixa",f:["post","mob"],r:"10 repetições",b:"Inspire preparando; expire abrindo os braços",g:"Menor amplitude, mãos mais próximas",a:"Costelas fechadas; sem elevar ombros",x:[]},
{n:"Abdução de quadril em pé com elástico",e:"faixa",f:["eq","core","post"],r:"10 por lado",b:"Expire ao abrir a perna",g:"Elástico mais leve e apoio da mão na parede",a:"Tronco ereto; pelve nivelada",x:["equil"]},
{n:"Báscula pélvica sentado na bola",e:"bola",f:["mob","post","core"],r:"10 repetições",b:"Inspire na posição neutra; expire inclinando a pelve",g:"Pés bem afastados e bola contra a parede",a:"Coluna alta; joelhos sobre os tornozelos",x:[]},
{n:"Ponte com pés na bola",e:"bola",f:["core","post"],r:"8 repetições",b:"Expire subindo; inspire descendo",g:"Bola mais próxima do quadril, subida curta",a:"Pelve nivelada; sem arquear a lombar",x:["equil","gest"]},
{n:"Rolamento da bola com joelhos (Roll-Out)",e:"bola",f:["core"],r:"8 repetições",b:"Expire ao rolar; inspire ao voltar",g:"Rolar curto, com a bola apoiada na parede",a:"Sem afundar a lombar; ombros estáveis",x:["lomb","equil","osteo"],v:1},
{n:"Pressão de bola pequena entre os joelhos (Ball Squeeze)",e:"bola",f:["core","post"],r:"10 repetições",b:"Expire pressionando; nunca prender o ar",g:"Pressão leve, com os pés apoiados no chão",a:"Pelve neutra; ombros relaxados",x:["gest"]},
{n:"Elevação de braços com bola pequena entre as mãos",e:"bola",f:["post","mob"],r:"8 repetições",b:"Inspire preparando; expire elevando os braços",g:"Menor amplitude, sentado na cadeira",a:"Costelas fechadas; ombros longe das orelhas",x:["ombr"]},
{n:"Círculos de braços com pesos leves (Arm Circles)",e:"peso",f:["post","mob"],r:"8 por sentido",b:"Inspire preparando; expire fazendo o círculo",g:"Sem peso ou com peso muito leve; círculos menores",a:"Ombros longe das orelhas; costelas fechadas",x:["ombr"]},
{n:"Rosca de bíceps com pesos leves, coluna alongada",e:"peso",f:["post","core"],r:"10 repetições",b:"Expire flexionando; inspire estendendo",g:"Peso mais leve ou só um braço por vez",a:"Cotovelos junto ao corpo; abdômen firme",x:[]},
{n:"Remada em pé com pesos leves (Rowing)",e:"peso",f:["post","core"],r:"10 repetições",b:"Expire puxando; inspire voltando",g:"Peso mais leve, tronco mais alto e amplitude menor",a:"Coluna longa; escápulas para baixo",x:["lomb","osteo"]},
{n:"Abertura de braços deitado com pesos leves (Chest Fly)",e:"peso",f:["post","mob"],r:"8 repetições",b:"Inspire abrindo; expire fechando os braços",g:"Sem peso e com menor amplitude",a:"Cotovelos levemente flexionados; costelas fechadas",x:["ombr","gest"]},
{n:"Equilíbrio unipodal com elevação de braços e pesos leves",e:"peso",f:["eq","post"],r:"6 por perna",b:"Expire elevando os braços; inspire descendo",g:"Sem peso e com apoio da mão na parede",a:"Pelve nivelada; olhar em um ponto fixo",x:["equil","ombr"]},
{n:"Pressão do Magic Circle entre as mãos",e:"anel",f:["core","post"],r:"10 repetições",b:"Expire pressionando; nunca prender o ar",g:"Pressão leve e contínua, anel na altura do peito",a:"Ombros baixos; costelas fechadas",x:["hiper"]},
{n:"Ponte com anel entre os joelhos",e:"anel",f:["core","post"],r:"10 repetições",b:"Expire subindo; inspire descendo",g:"Subida curta e pressão leve",a:"Pelve nivelada; glúteos ativos",x:["gest"]},
{n:"Abdução de quadril lateral com anel",e:"anel",f:["core","post","eq"],r:"10 por lado",b:"Expire ao empurrar o anel",g:"Menor amplitude, cabeça apoiada no braço",a:"Quadril empilhado; sem girar o tronco",x:[]},
{n:"Footwork no Reformer",e:"aparelho",f:["core","post","eq"],r:"10 repetições por posição",b:"Expire estendendo; inspire retornando",g:"Mola mais pesada (menos carga) e amplitude reduzida",a:"Joelhos alinhados com os pés; pelve estável",x:[]},
{n:"Séries de braços sentado no Reformer",e:"aparelho",f:["post","mob"],r:"8 repetições",b:"Expire ao empurrar; inspire ao retornar",g:"Mola leve e posição sentada ereta",a:"Escápulas deprimidas; tronco alto",x:[]},
{n:"Elefante no Reformer (Elephant)",e:"aparelho",f:["alo","mob"],r:"6 repetições",b:"Expire empurrando a carrinho; inspire voltando",g:"Joelhos dobrados e amplitude curta",a:"Cabeça não abaixa do nível do coração; coluna alongada",x:["hiper","osteo"]},
{n:"Canivete no Reformer (Jackknife) — inversão",e:"aparelho",f:["core"],r:"4 repetições",b:"Expire elevando; inspire descendo",g:"Substituir por Footwork",a:"Controle total do quadril; sem peso no pescoço",x:["cerv","hiper","lomb","gest","equil","osteo"],v:1}
];
/* Aquecimento e volta à calma do Pilates: [nome, respiração, restrições que excluem] */
const WU_P=[["Respiração diafragmática deitado ou sentado","Inspire pelo nariz expandindo as costelas; expire pela boca",[]],["Mobilização de ombros em círculos","Inspire subindo; expire girando para trás",[]],["Báscula pélvica suave","Expire inclinando a pelve; inspire neutro",[]],["Flexão lateral de tronco sentado","Inspire crescendo; expire inclinando",["cerv"]]];
const CD_P=[["Posição de descanso (Child’s Pose) com apoio","Respiração lenta e profunda"],["Alongamento lateral da sereia (Mermaid)","Inspire alongando; expire inclinando"],["Respiração final com relaxamento","Inspire em 4 tempos; expire em 6 tempos"]];

/* ---------- FUNCIONAL: equipamentos e exercícios ---------- */
const EQN_F={corpo:"Peso corporal (solo)",halter:"Pesos (halteres)",kb:"Kettlebell",elast:"Elástico / Mini Band",corda:"Corda (naval ou de pular)",bolamed:"Bolas (medicinal ou suíça)",cones:"Cones",step:"Step ou Banco",quadra:"Quadra / espaço amplo"};
const EX_F=[
{n:"Agachamento livre até a cadeira",e:"corpo",f:["for","core"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Reduzir a profundidade ou usar apoio nas mãos",a:"Joelhos alinhados com os pés; coluna neutra; calcanhares no chão",x:[]},
{n:"Ponte de glúteos",e:"corpo",f:["for","core","mob"],r:"3 séries de 10",b:"Expire subindo; inspire descendo",g:"Subida curta, só até o quadril sair do chão",a:"Pelve nivelada; sem arquear a lombar",x:["gest"]},
{n:"Prancha com apoio nos joelhos",e:"corpo",f:["core","for"],r:"3 séries de 20 a 30 segundos",b:"Respiração contínua, sem prender o ar",g:"Apoiar as mãos em um banco ou na parede",a:"Quadril alinhado; ombros longe das orelhas",x:["gest","ombr","hiper"]},
{n:"Afundo estático com apoio",e:"corpo",f:["for","eq"],r:"3 séries de 8 por perna",b:"Inspire descendo; expire subindo",g:"Segurar na parede ou cadeira e reduzir a amplitude",a:"Joelho da frente alinhado com o pé; tronco ereto",x:["equil","joel"]},
{n:"Agachamento com salto",e:"corpo",f:["car","for"],r:"3 séries de 8",b:"Expire ao saltar; inspire ao aterrissar",g:"Substituir por agachamento livre sem salto",a:"Aterrissar de forma suave, com joelhos semiflexionados",x:["joel","hiper","lomb","equil","gest","osteo"],v:1},
{n:"Polichinelo sem impacto (Step-Jack)",e:"corpo",f:["car"],r:"3 séries de 40 segundos",b:"Respiração rítmica e contínua",g:"Reduzir o ritmo e a abertura dos braços",a:"Postura alta; passos leves",x:[]},
{n:"Marcha com elevação de joelhos",e:"corpo",f:["car","eq"],r:"3 séries de 40 segundos",b:"Respiração contínua no ritmo da marcha",g:"Marcha simples, apoiando a mão na parede",a:"Tronco alto; abdômen firme",x:["equil"]},
{n:"Deslocamento lateral (Side Steps)",e:"corpo",f:["car","eq"],r:"3 séries de 30 segundos",b:"Respiração contínua",g:"Passos curtos e lentos",a:"Joelhos levemente flexionados; peito aberto",x:["equil","joel"]},
{n:"Boxe sombra (Shadow Boxing)",e:"corpo",f:["car","core"],r:"3 séries de 40 segundos",b:"Expire a cada golpe",g:"Golpes lentos e sem estender totalmente os braços",a:"Ombros relaxados; pés na largura dos quadris",x:["ombr"]},
{n:"Bird-Dog (quatro apoios)",e:"corpo",f:["core","eq","mob"],r:"3 séries de 6 por lado",b:"Expire ao estender; inspire ao retornar",g:"Estender só o braço ou só a perna",a:"Pelve nivelada; pescoço alinhado",x:["equil","ombr"]},
{n:"Dead Bug",e:"corpo",f:["core"],r:"3 séries de 8 por lado",b:"Expire ao estender; inspire ao voltar",g:"Tocar o calcanhar no chão, com joelhos dobrados",a:"Lombar estável, sem arquear",x:["gest"]},
{n:"Gato-Vaca",e:"corpo",f:["mob","core"],r:"2 séries de 8 ciclos lentos",b:"Inspire abrindo o peito; expire arredondando a coluna",g:"Reduzir a amplitude ou fazer sentado",a:"Mover vértebra a vértebra",x:["ombr"]},
{n:"Mobilidade de quadril 90/90",e:"corpo",f:["mob"],r:"2 séries de 6 por lado",b:"Respiração lenta e contínua",g:"Sentar sobre uma almofada ou banco",a:"Coluna alta; sem forçar a articulação",x:["joel"]},
{n:"Rotação torácica deitado de lado (Open Book)",e:"corpo",f:["mob"],r:"2 séries de 8 por lado",b:"Inspire preparando; expire abrindo o braço",g:"Menor amplitude, joelhos apoiados em almofada",a:"Joelhos juntos; giro vindo da parte alta das costas",x:["ombr","cerv"]},
{n:"Elevação de calcanhares com apoio",e:"corpo",f:["eq","for"],r:"3 séries de 12",b:"Expire subindo; inspire descendo",g:"Segurar na parede com as duas mãos",a:"Peso nos dedos; tornozelos alinhados",x:[]},
{n:"Equilíbrio unipodal com apoio",e:"corpo",f:["eq","core"],r:"3 séries de 30 segundos por perna",b:"Respiração contínua e calma",g:"Mão na parede; ponta do pé tocando o chão",a:"Pelve nivelada; olhar em um ponto fixo",x:[]},
{n:"Agachamento Goblet com halter",e:"halter",f:["for","mob"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Sem carga ou com halter leve; agachar até a cadeira",a:"Coluna neutra; halter junto ao peito; joelhos alinhados",x:["lomb","osteo","gest"]},
{n:"Remada unilateral com halter apoiada na cadeira",e:"halter",f:["for","core"],r:"3 séries de 10 por lado",b:"Expire puxando; inspire voltando",g:"Carga leve e apoio firme na cadeira",a:"Coluna neutra; escápula para baixo",x:["lomb","osteo","ombr"]},
{n:"Desenvolvimento de ombros com halteres sentado",e:"halter",f:["for"],r:"3 séries de 10",b:"Expire empurrando; inspire descendo",g:"Cargas leves e amplitude menor",a:"Costelas fechadas; sem arquear a lombar",x:["ombr","cerv","hiper"]},
{n:"Levantamento terra romeno com halteres",e:"halter",f:["for","core"],r:"3 séries de 8",b:"Inspire descendo; expire subindo",g:"Sem carga, só o movimento de dobrar o quadril",a:"Coluna neutra; halteres rente às pernas",x:["lomb","osteo","hiper","gest","cerv"],v:1},
{n:"Agachamento Goblet com kettlebell",e:"kb",f:["for","mob"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Carga leve e agachar até a cadeira",a:"Kettlebell junto ao peito; coluna neutra",x:["lomb","osteo","gest"]},
{n:"Kettlebell Swing",e:"kb",f:["car","for"],r:"3 séries de 12",b:"Expire ao projetar o quadril; inspire na descida",g:"Substituir por Goblet com carga leve",a:"Movimento vem do quadril, não dos braços; coluna neutra",x:["lomb","osteo","hiper","gest","cerv","ombr","equil"],v:1},
{n:"Caminhada do fazendeiro (Farmer's Walk)",e:"kb",f:["for","core","eq"],r:"3 percursos curtos de 20 a 30 passos",b:"Respiração contínua, sem prender o ar",g:"Carga leve e percurso mais curto",a:"Postura alta; ombros nivelados",x:["equil","hiper"]},
{n:"Caminhada lateral com mini band",e:"elast",f:["for","eq"],r:"3 séries de 10 passos por lado",b:"Respiração contínua",g:"Faixa mais leve e passos curtos",a:"Joelhos alinhados; sem inclinar o tronco",x:["equil"]},
{n:"Remada com elástico sentado",e:"elast",f:["for","mob"],r:"3 séries de 12",b:"Expire puxando; inspire voltando",g:"Elástico mais leve ou sentado na cadeira",a:"Escápulas para baixo; peito aberto",x:[]},
{n:"Pallof Press com elástico",e:"elast",f:["core","for"],r:"3 séries de 8 por lado",b:"Expire ao estender os braços",g:"Elástico mais leve e menor amplitude",a:"Tronco imóvel; abdômen firme",x:["ombr"]},
{n:"Agachamento com elástico acima dos joelhos",e:"elast",f:["for"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Elástico leve e agachar até a cadeira",a:"Joelhos empurrando levemente o elástico para fora",x:[]},
{n:"Ondas alternadas com corda naval (Battle Rope)",e:"corda",f:["car","for"],r:"3 séries de 20 a 30 segundos",b:"Respiração contínua, sem prender o ar",g:"Ondas lentas, com menor amplitude",a:"Joelhos levemente flexionados; coluna neutra",x:["ombr","cerv","hiper","lomb","gest"],v:1},
{n:"Corda de pular em ritmo leve",e:"corda",f:["car","eq"],r:"3 séries de 30 segundos",b:"Respiração contínua e rítmica",g:"Simular o movimento sem a corda, com saltinhos baixos",a:"Saltos baixos; aterrissar na ponta dos pés com joelhos macios",x:["joel","hiper","lomb","equil","gest","osteo"],v:1},
{n:"Coordenação na corda esticada no chão (passos laterais e frente-trás)",e:"corda",f:["eq","car"],r:"3 séries de 30 segundos",b:"Respiração contínua",g:"Passos lentos, olhando para os pés",a:"Postura alta; pisar de leve",x:["equil"]},
{n:"Zigue-zague entre cones (Slalom)",e:"cones",f:["car","eq"],r:"4 passagens",b:"Respiração contínua",g:"Caminhar entre os cones, com mais distância entre eles",a:"Passos curtos; olhar à frente; joelhos semiflexionados",x:["equil","joel"]},
{n:"Deslocamento lateral entre cones",e:"cones",f:["car","eq","for"],r:"4 passagens",b:"Respiração contínua",g:"Passos curtos e cones mais próximos",a:"Joelhos alinhados; não cruzar os pés",x:["equil","joel"]},
{n:"Toque nos cones com agachamento",e:"cones",f:["for","car","mob"],r:"3 séries de 6 cones",b:"Expire ao descer e tocar; inspire ao subir",g:"Cones elevados sobre um banco, sem agachar fundo",a:"Coluna neutra; joelhos alinhados",x:["joel","lomb","osteo","gest"]},
{n:"Sequência de cones por cor (coordenação e atenção)",e:"cones",f:["eq","car"],r:"3 séries de 40 segundos",b:"Respiração contínua",g:"Caminhar entre os cones, em ritmo lento",a:"Olhar à frente; passos controlados",x:["equil"]},
{n:"Agilidade em T (Cone Drill)",e:"cones",f:["car","eq"],r:"3 repetições",b:"Respiração contínua; recupere entre as repetições",g:"Fazer em ritmo de caminhada",a:"Mudar de direção com passos curtos; frear com controle",x:["equil","joel","hiper","lomb","gest","osteo"],v:1},
{n:"Caminhada rápida na quadra com mudanças de direção",e:"quadra",f:["car","eq"],r:"3 a 5 minutos contínuos",b:"Respiração nasal em ritmo que permita conversar",g:"Caminhar em linha reta, em ritmo leve",a:"Postura alta; olhar à frente",x:[]},
{n:"Trote leve na quadra",e:"quadra",f:["car"],r:"3 voltas em ritmo confortável",b:"Respiração contínua, ritmo em que ainda consiga conversar",g:"Alternar 1 minuto de trote com 1 minuto de caminhada",a:"Passos leves; tronco ereto",x:["joel","hiper","gest","osteo","equil","lomb"]},
{n:"Marcha lateral e de costas na linha da quadra",e:"quadra",f:["eq","car"],r:"4 idas e voltas",b:"Respiração contínua",g:"Fazer só para frente, perto de uma parede",a:"Passos curtos; olhar por cima do ombro com cuidado",x:["equil","cerv"]},
{n:"Tiros curtos de 10 a 15 m com recuperação caminhando",e:"quadra",f:["car"],r:"6 tiros",b:"Expire forte no fim do tiro; recupere com respiração profunda",g:"Substituir por caminhada rápida",a:"Só após aquecimento completo; frear com controle",x:["joel","hiper","lomb","gest","osteo","equil","cerv","ombr"],v:1},
{n:"Subida no step (Step-Up)",e:"step",f:["for","car"],r:"3 séries de 8 por perna",b:"Expire subindo; inspire descendo",g:"Step baixo e apoio na parede",a:"Pé inteiro apoiado no step; joelho alinhado",x:["equil","joel"]},
{n:"Marcha no step (Step Touch)",e:"step",f:["car","eq"],r:"3 séries de 40 segundos",b:"Respiração contínua",g:"Fazer no chão, sem step",a:"Pisar com o pé inteiro; postura alta",x:["equil"]},
{n:"Flexão de braços inclinada no banco",e:"step",f:["for","core"],r:"3 séries de 8",b:"Inspire descendo; expire empurrando",g:"Apoiar as mãos em um banco mais alto ou na parede",a:"Corpo em linha reta; cotovelos próximos",x:["ombr","cerv","hiper","gest","osteo"]},
{n:"Arremesso de bola medicinal na parede (Wall Ball)",e:"bolamed",f:["car","for"],r:"3 séries de 8",b:"Expire ao arremessar",g:"Passes curtos e bola leve",a:"Coluna neutra; usar as pernas para impulsionar",x:["ombr","lomb","hiper","gest","osteo","cerv"],v:1},
{n:"Rotação de tronco com bola medicinal em pé",e:"bolamed",f:["core","mob"],r:"3 séries de 8 por lado",b:"Expire ao girar",g:"Bola leve e giro menor",a:"Quadris estáveis; giro vindo do tronco",x:["lomb","osteo","gest","cerv"]},
{n:"Agachamento com bola medicinal ao peito",e:"bolamed",f:["for","mob"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Bola leve e agachar até a cadeira",a:"Bola junto ao peito; coluna neutra",x:["lomb","osteo","gest"]},
{n:"Elevação de bola medicinal à frente",e:"bolamed",f:["core","for"],r:"3 séries de 10",b:"Expire elevando; inspire descendo",g:"Bola leve e altura até o peito",a:"Ombros longe das orelhas; abdômen firme",x:["ombr","hiper"]},
{n:"Ponte com pés na bola suíça",e:"bolamed",f:["core","for","mob"],r:"3 séries de 8",b:"Expire subindo; inspire descendo",g:"Bola mais próxima do quadril, subida curta",a:"Pelve nivelada; sem arquear a lombar",x:["equil","gest"]},
{n:"Prancha com antebraços na bola suíça",e:"bolamed",f:["core"],r:"3 séries de 20 segundos",b:"Respiração contínua, sem prender o ar",g:"Apoiar os joelhos no chão ou trabalhar contra a parede",a:"Corpo alinhado; ombros longe das orelhas",x:["gest","ombr","hiper","equil"]},
{n:"Agachamento com bola suíça na parede (Wall Squat)",e:"bolamed",f:["for","eq"],r:"3 séries de 10",b:"Inspire descendo; expire subindo",g:"Descer menos e manter a bola firme entre as costas e a parede",a:"Joelhos alinhados com os pés; peso nos calcanhares",x:["joel"]}
];
const WU_F=[["Marcha no lugar com balanço dos braços","Respiração nasal em ritmo confortável",[]],["Mobilização de ombros em círculos","Inspire subindo; expire girando para trás",[]],["Círculos de quadril em pé (com apoio, se necessário)","Respiração contínua",[]],["Rotação de tronco em pé","Inspire crescendo; expire girando",[]],["Agachamento parcial com apoio","Inspire descendo; expire subindo",["joel"]]];
const CD_F=[["Alongamento de quadríceps em pé com apoio","Respiração lenta; expire soltando"],["Alongamento de posterior de coxa","Inspire alongando; expire aprofundando suavemente"],["Alongamento de peitoral na parede","Respiração profunda"],["Respiração final com relaxamento","Inspire em 4 tempos; expire em 6 tempos"]];

/* ---------- Configuração de cada modalidade ---------- */
const MODOS={
 pilates:{
  aula:"Pilates",
  perfis:{ini:"Iniciantes",int:"Intermediário",ido:"Idosos / Terceira Idade",mis:"Turma Mista",reab:"Reabilitação / Cuidados com a Coluna"},
  focos:{mob:"Mobilidade de Coluna",core:"Fortalecimento de Core",post:"Postura e Alinhamento",alo:"Alongamento e Respiração",eq:"Equilíbrio e Coordenação"},
  equips:EQN_P, padrao:["mat","bola","peso","faixa"],   /* equipamentos marcados como "da unidade" na primeira vez */
  ex:EX_P, wu:WU_P, cd:CD_P, nwu:3,
  reabRestr:["lomb"],   /* perfil Reabilitação aplica trava de coluna */
  alertasPerfil:{
   ido:"Perfil Idosos: exercícios avançados excluídos; priorizar apoio, transições lentas e respiração confortável.",
   reab:"Perfil Reabilitação: tratado com cuidados de coluna; exercícios avançados excluídos."},
  benef:{mob:"deixar as costas mais soltas para pegar peso, abaixar e levantar com menos esforço",core:"fortalecer a região central do corpo, que ajuda a sustentar as costas em tarefas como carregar sacolas",post:"cuidar da postura ao sentar, caminhar e usar o celular, aliviando tensões no pescoço e nos ombros",alo:"soltar a rigidez do corpo e acalmar a respiração, ajudando no relaxamento e no sono",eq:"ganhar firmeza e segurança ao caminhar, subir escadas e se levantar"},
  dicas:{mob:["Ao sentar, alongue o topo da cabeça em direção ao teto e gire o tronco devagar de um lado ao outro, sem forçar.","Inspire pelo nariz e solte o ar lentamente pela boca enquanto se movimenta."],
   core:["Ao levantar de uma cadeira, solte o ar e aproxime levemente o umbigo da coluna.","Faça 5 respirações profundas, sentindo as costelas se abrirem para os lados."],
   post:["Na frente do computador ou do celular, apoie os pés no chão e deixe os ombros longe das orelhas.","A cada hora, faça 3 respirações lentas e alongue a coluna para cima."],
   alo:["Antes de dormir, inspire contando 4 segundos e solte o ar contando 6, por 1 minuto.","Ao acordar, espreguice-se devagar e alongue as costas ainda na cama."],
   eq:["Escovando os dentes, apoie-se na pia e tente ficar alguns segundos em um pé só, com segurança.","Respire de forma calma e olhe para um ponto fixo à frente para manter o equilíbrio."]},
  papel:"instrutor de Pilates habilitado",
  regra1:"Não sugira inversões, flexão extrema de coluna, hiperextensão, nem apneia/manobra de Valsalva."
 },
 funcional:{
  aula:"Treino Funcional",
  perfis:{ini:"Iniciantes",int:"Intermediário",ido:"Idosos / Terceira Idade",mis:"Turma Mista",reab:"Retorno gradual ao exercício"},
  focos:{for:"Força Global",mob:"Mobilidade e Flexibilidade",car:"Condicionamento Cardiorrespiratório",eq:"Equilíbrio e Coordenação",core:"Core e Estabilidade"},
  equips:EQN_F, padrao:["corpo","halter","elast","corda","bolamed","cones","quadra"],
  ex:EX_F, wu:WU_F, cd:CD_F, nwu:4,
  reabRestr:[],
  alertasPerfil:{
   ido:"Perfil Idosos: exercícios avançados e de impacto excluídos; priorizar apoio, transições lentas e respiração confortável.",
   reab:"Retorno gradual ao exercício: exercícios avançados excluídos; começar com cargas leves, progredir devagar e interromper diante de dor."},
  benef:{for:"ficar mais forte para carregar compras, subir escadas e levantar do chão com mais segurança",mob:"se movimentar com mais liberdade nas articulações e reduzir a rigidez do dia a dia",car:"melhorar o fôlego e a disposição para as atividades do dia a dia",eq:"ganhar firmeza e segurança ao caminhar, subir escadas e se levantar",core:"fortalecer o centro do corpo, que protege as costas ao se abaixar, levantar e carregar peso"},
  dicas:{for:["Treine o levantar: sente e levante de uma cadeira sem usar as mãos, soltando o ar na subida (5 vezes).","Ao carregar sacolas, divida o peso entre os dois lados e mantenha o corpo ereto."],
   mob:["Ao acordar, faça círculos suaves com os ombros e o quadril por 1 minuto.","A cada hora sentado, levante, alongue o corpo para cima e respire fundo 3 vezes."],
   car:["Caminhe em um ritmo em que ainda consiga conversar, por 10 minutos, com segurança.","Quando se sentir confortável, prefira escadas ao elevador, sem pressa."],
   eq:["Escovando os dentes, apoie-se na pia e tente ficar alguns segundos em um pé só, com segurança.","Respire de forma calma e olhe para um ponto fixo à frente para manter o equilíbrio."],
   core:["Ao levantar da cama, solte o ar e firme levemente a barriga antes de se erguer.","Faça 5 respirações profundas, sentindo as costelas se abrirem para os lados."]},
  papel:"instrutor de treino funcional (profissional de Educação Física habilitado)",
  regra1:"Não sugira saltos ou exercícios de alto impacto quando houver restrição, nem cargas máximas, treino até a falha ou apneia/manobra de Valsalva. Use cargas leves a moderadas e progressão gradual."
 }
};

/* Alertas clínicos por restrição (valem nas duas modalidades) */
const ALERTAS={
 lomb:"Lombalgia/Hérnia: manter coluna neutra, evitar rolamentos, elevação de pernas estendidas, flexão de tronco com carga e cargas pesadas sobre a coluna. Exercícios de risco foram removidos.",
 cerv:"Cervicalgia: evitar flexão cervical sustentada e mãos atrás da cabeça; manter a cabeça apoiada. Exercícios que sobrecarregam o pescoço foram removidos.",
 hiper:"Hipertensão: evitar apneia (manobra de Valsalva), inversões, isometrias longas, esforço máximo e transições bruscas. Manter cabeça acima do coração; orientar respiração contínua.",
 equil:"Limitação de equilíbrio: priorizar apoio de parede ou cadeira. Exercícios unipodais sem apoio e transições difíceis foram removidos.",
 gest:"Gestantes: evitar decúbito dorsal prolongado, posição prona, flexão abdominal intensa e impacto. Exigir liberação médica e respeitar o desconforto.",
 osteo:"Osteoporose (texto livre): evitar flexão e rotação de coluna com carga e impacto. Exercícios desse tipo foram removidos.",
 joel:"Joelho (texto livre): evitar saltos, agachamentos profundos e afundos com carga; ajustar a amplitude e interromper diante de dor.",
 ombr:"Ombro (texto livre): evitar movimentos acima da cabeça e apoio de carga sobre os braços; ajustar a amplitude e interromper diante de dor."
};

/* ---------- Estado e utilidades ---------- */
let modo="pilates";   /* modalidade atual */
let plano=null;       /* plano atual (pode ser editado: trocar/remover) */
const $=id=>document.getElementById(id);
const vals=sel=>[...document.querySelectorAll(sel+" input:checked")].map(i=>i.value);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const alertaTxt=(k,m)=>m.alertasPerfil[k]||ALERTAS[k]||"";
const hojeISO=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
const fmtData=iso=>{if(!iso)return "";const a=iso.split("-");return a.length===3?a[2]+"/"+a[1]+"/"+a[0]:iso};

/* Lembra, neste navegador (localStorage), o professor e os equipamentos da unidade */
function lerProf(){try{return JSON.parse(localStorage.getItem("prof_sesc")||"{}")}catch(e){return {}}}
function salvarProf(n,i){try{localStorage.setItem("prof_sesc",JSON.stringify({n:n,i:i}))}catch(e){}}
function lerDisp(){try{const v=JSON.parse(localStorage.getItem("disp_"+modo)||"null");return Array.isArray(v)?v:null}catch(e){return null}}
function salvarDisp(a){try{localStorage.setItem("disp_"+modo,JSON.stringify(a))}catch(e){}}

/* "Quero usar hoje": mostra só os equipamentos da unidade; novos entram marcados */
function montarHoje(){
 const m=MODOS[modo],disp=vals("#equipsDisp");
 const marcados=new Set(vals("#equipsHoje"));
 const conhecidos=new Set([...document.querySelectorAll("#equipsHoje input")].map(i=>i.value));
 $("equipsHoje").innerHTML=disp.map(k=>`<label><input type="checkbox" value="${k}"${(!conhecidos.has(k)||marcados.has(k))?" checked":""}> ${m.equips[k]}</label>`).join("")||`<span class="dica">Marque acima os equipamentos que a unidade tem.</span>`;
}

/* Monta selects e equipamentos conforme a modalidade escolhida */
function montarModo(){
 const m=MODOS[modo];
 $("perfil").innerHTML=Object.entries(m.perfis).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
 $("foco").innerHTML=Object.entries(m.focos).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
 const disp=(lerDisp()||m.padrao).filter(k=>m.equips[k]);
 $("equipsDisp").innerHTML=Object.entries(m.equips).map(([k,v])=>`<label><input type="checkbox" value="${k}"${disp.includes(k)?" checked":""}> ${v}</label>`).join("");
 $("equipsHoje").innerHTML="";
 montarHoje();
 document.querySelectorAll(".modo").forEach(b=>{
  const ativo=b.dataset.modo===modo;
  b.classList.toggle("ativo",ativo);
  b.setAttribute("aria-pressed",ativo?"true":"false");
 });
}
/* Troca de modalidade: reconstrói o formulário e esconde o plano anterior */
document.querySelectorAll(".modo").forEach(b=>b.addEventListener("click",()=>{
 if(b.dataset.modo===modo)return;
 modo=b.dataset.modo;
 montarModo();
 $("out").classList.add("hidden");$("out").innerHTML="";plano=null;
}));
/* Ao mudar os equipamentos da unidade: salva e atualiza a lista de "hoje" */
$("equipsDisp").addEventListener("change",()=>{salvarDisp(vals("#equipsDisp"));montarHoje()});

/* Checkbox "Nenhuma" é exclusivo em relação às demais */
$("restr").addEventListener("change",e=>{
 const t=e.target,all=[...document.querySelectorAll("#restr input")];
 if(t.value==="none"&&t.checked)all.forEach(i=>{if(i!==t)i.checked=false});
 else if(t.checked)all.find(i=>i.value==="none").checked=false;
 if(!all.some(i=>i.checked))all.find(i=>i.value==="none").checked=true;
});

/* ===== Escolha dos exercícios =====
   Foco principal primeiro; no máximo 3 por equipamento (para variar).
   Com embaralhar=true, a ordem dentro de cada nível é sorteada (outra variação). */
function escolher(elig,foco,N,embaralhar){
 const nivel=x=>x.f.includes(foco)?(x.f[0]===foco?0:1):2;
 let ord=[...elig];
 if(embaralhar)ord=ord.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
 ord.sort((a,b)=>nivel(a)-nivel(b));
 const cnt={},sel=[];
 ord.forEach(x=>{if(sel.length<N&&(cnt[x.e]||0)<3){sel.push(x);cnt[x.e]=(cnt[x.e]||0)+1}});
 ord.forEach(x=>{if(sel.length<N&&!sel.includes(x))sel.push(x)});
 return sel;
}
/* Recalcula o tempo de cada exercício quando a lista muda */
function recalc(){const p=plano;p.per=Math.round((p.dur-p.wu-p.cd)/Math.max(p.sel.length,1))}
/* Itens de aquecimento (já filtrados pelas restrições) */
function itensAquecimento(p,m){return m.wu.filter(w=>!w[2].some(k=>p.restr.includes(k))).slice(0,m.nwu)}

/* ===== Motor de decisão ===== */
function gerar(ev){
 ev.preventDefault();
 const m=MODOS[modo];
 const prof=$("prof").value.trim(),idp=$("idprof").value.trim();
 if(!prof||!idp){alert("Informe o nome e o ID do professor.");return}
 salvarProf(prof,idp);
 const perfil=$("perfil").value,foco=$("foco").value,dur=+$("dur").value;
 const disp=vals("#equipsDisp");
 let equips=vals("#equipsHoje");
 if(!equips.length)equips=disp.length?disp:[Object.keys(m.equips)[0]];
 const livre=$("livre").value.trim(),restr=new Set(vals("#restr").filter(v=>v!=="none"));
 /* Interpreta o texto livre por palavras-chave */
 if(/osteopo/i.test(livre))restr.add("osteo");
 if(/h[eé]rnia|lombar|ci[aá]tic/i.test(livre))restr.add("lomb");
 if(/gr[aá]vid|gestan/i.test(livre))restr.add("gest");
 if(/press[aã]o alta|hipertens/i.test(livre))restr.add("hiper");
 if(/pesco[cç]o|cervic/i.test(livre))restr.add("cerv");
 if(/joelh|menisc/i.test(livre))restr.add("joel");
 if(/ombro|manguito|bursite/i.test(livre))restr.add("ombr");
 /* Perfis aplicam travas automáticas */
 if(perfil==="ido")restr.add("equil");
 if(perfil==="reab")m.reabRestr.forEach(k=>restr.add(k));
 const banAdv=perfil!=="int";
 const removidos=[];
 const elig=m.ex.filter(x=>{
  if(!equips.includes(x.e))return false;
  const bloq=(banAdv&&x.v)||x.x.some(k=>restr.has(k));
  if(bloq)removidos.push(x.n);
  return !bloq;
 });
 const N=dur===45?5:dur===50?6:7;
 const sel=escolher(elig,foco,N,false);
 const wu=dur===60?10:8,cd=dur===45?7:dur===50?7:10;
 const cuid=new Set(restr);if(perfil==="ido")cuid.add("ido");if(perfil==="reab")cuid.add("reab");
 plano={modo,prof,id:idp,turma:$("turma").value.trim(),data:$("data").value,hora:$("hora").value,
  perfil,foco,dur,equips,outros:$("equipOutros").value.trim(),restr:[...restr],livre,
  elig,sel,removidos,wu,cd,per:0,cuid:[...cuid],N};
 recalc();
 render(true);
}

/* ===== Ações sobre o plano: variação, trocar, remover, adicionar ===== */
function variar(){
 const p=plano,chave=a=>a.map(x=>x.n).join("|");
 let nova=p.sel;
 for(let t=0;t<8;t++){nova=escolher(p.elig,p.foco,p.N,true);if(chave(nova)!==chave(p.sel))break}
 p.sel=nova;recalc();render(true);
}
function livres(){return plano.elig.filter(x=>!plano.sel.includes(x))}
function sortear(lista){const pref=lista.filter(x=>x.f.includes(plano.foco));const pool=pref.length?pref:lista;return pool[Math.floor(Math.random()*pool.length)]}
function trocar(i){
 const l=livres();
 if(!l.length){alert("Não há outro exercício compatível com os equipamentos e restrições marcados.");return}
 plano.sel[i]=sortear(l);render(false);
}
function remover(i){
 if(plano.sel.length<=1){alert("O plano precisa ter pelo menos 1 exercício.");return}
 plano.sel.splice(i,1);recalc();render(false);
}
function adicionar(){
 const l=livres();
 if(!l.length){alert("Não há mais exercícios compatíveis para adicionar.");return}
 plano.sel.push(sortear(l));recalc();render(false);
}

/* ===== Modo Aula: salva o plano atual e abre a página aula.html ===== */
function dadosAula(){
 const p=plano,m=MODOS[p.modo],aq=itensAquecimento(p,m);
 const seg=(min,n)=>Math.max(10,Math.round(min*60/Math.max(n,1)));
 return {
  aula:m.aula,perfil:m.perfis[p.perfil],foco:m.focos[p.foco],dur:p.dur,
  prof:p.prof,id:p.id,turma:p.turma,data:fmtData(p.data||hojeISO()),hora:p.hora,
  equips:p.equips.map(e=>m.equips[e]),outros:p.outros,
  alertas:p.cuid.map(k=>alertaTxt(k,m)),
  etapas:[].concat(
   aq.map(w=>({tipo:"Aquecimento",n:w[0],b:w[1],seg:seg(p.wu,aq.length)})),
   p.sel.map(x=>({tipo:"Parte principal",n:x.n,equip:m.equips[x.e],r:x.r,b:x.b,g:x.g,a:x.a,seg:Math.max(30,Math.round((p.dur-p.wu-p.cd)*60/Math.max(p.sel.length,1)))})),
   m.cd.map(w=>({tipo:"Volta à calma",n:w[0],b:w[1],seg:seg(p.cd,m.cd.length)}))
  )
 };
}
function abrirAula(){
 const json=JSON.stringify(dadosAula());
 let ok=true;
 try{localStorage.setItem("aula_sesc",json)}catch(e){ok=false}
 const url="aula.html"+(ok?"":"#"+encodeURIComponent(json));
 const w=window.open(url,"_blank");
 if(!w)location.href=url;
}

/* ===== Renderização ===== */
function render(rolar){
 const p=plano,m=MODOS[p.modo];
 let h=`<div class="bar nopr"><button onclick="window.print()">Imprimir / Salvar PDF</button><button onclick="abrirAula()">▶ Modo Aula (tela cheia)</button><button class="sec" onclick="variar()">↻ Gerar outra variação</button><button class="sec" onclick="limpar()">Limpar / Nova Aula</button></div>`;
 h+=`<div class="card"><h2>Plano de aula · ${m.aula} · ${m.perfis[p.perfil]} · ${m.focos[p.foco]}</h2><span class="tag">${p.dur} min</span><span class="tag">Equipamentos de hoje: ${p.equips.map(e=>m.equips[e]).join(", ")}</span>${p.outros?`<span class="tag">Outros: ${esc(p.outros)}</span>`:""}
  <p class="prof-line"><b>Professor(a):</b> ${esc(p.prof)} · <b>ID:</b> ${esc(p.id)}${p.turma?` · <b>Turma:</b> ${esc(p.turma)}`:""} · <b>Data:</b> ${fmtData(p.data||hojeISO())}${p.hora?` · <b>Horário:</b> ${esc(p.hora)}`:""}</p></div>`;
 /* Card de alerta clínico */
 if(p.cuid.length||p.livre){
  h+=`<div class="card alert"><h2>⚠ Alerta Clínico e Adaptação</h2><ul>${p.cuid.map(k=>`<li>${alertaTxt(k,m)}</li>`).join("")}</ul>`;
  if(p.livre)h+=`<p><b>Observação do professor:</b> ${esc(p.livre)}</p>`;
  h+=`<p><b>${p.removidos.length}</b> exercício(s) removido(s) por segurança: ${p.removidos.length?esc(p.removidos.join("; ")):"nenhum"}.</p></div>`;
 }else h+=`<div class="card info"><b>Sem restrições declaradas.</b> Confirme a triagem (anamnese e liberação médica) antes de iniciar.</div>`;
 if(p.elig.length<p.N)h+=`<div class="card alert"><b>Atenção:</b> só ${p.elig.length} exercício(s) seguro(s) disponíveis com os equipamentos e restrições marcados. Considere marcar mais equipamentos para hoje.</div>`;
 /* BLOCO 1 */
 const wu=itensAquecimento(p,m);
 h+=`<div class="card"><h2>Bloco 1 — Roteiro Técnico do Professor</h2>`;
 h+=`<h3><span class="time">0–${p.wu} min</span> · Aquecimento</h3>`;
 wu.forEach(w=>{h+=`<div class="ex"><b>${w[0]}</b><p>Respiração: ${w[1]}</p></div>`});
 h+=`<h3><span class="time">${p.wu}–${p.wu+p.per*p.sel.length} min</span> · Parte Principal (~${p.per} min por exercício)</h3>`;
 if(!p.sel.length)h+=`<p>Nenhum exercício disponível com os equipamentos e restrições marcados.</p>`;
 p.sel.forEach((x,i)=>{h+=`<div class="ex"><h4>${i+1}. ${x.n}</h4><span class="tag">${m.equips[x.e]}</span><span class="tag">${x.r}</span>
  <p><b>Respiração:</b> ${x.b}</p><p><b>Regressão:</b> ${x.g}</p><p><b>Atenção postural:</b> ${x.a}</p>
  <div class="acoes nopr"><button type="button" class="mini sec" onclick="trocar(${i})">⇄ Trocar</button><button type="button" class="mini sec" onclick="remover(${i})">✕ Remover</button></div></div>`});
 h+=`<div class="nopr"><button type="button" class="mini" onclick="adicionar()">+ Adicionar exercício</button></div>`;
 h+=`<h3><span class="time">Últimos ${p.cd} min</span> · Volta à Calma</h3>`;
 m.cd.forEach(w=>{h+=`<div class="ex"><b>${w[0]}</b><p>Respiração: ${w[1]}</p></div>`});
 h+=`<div class="ethic"><b>Aviso ético:</b> este plano é um apoio didático gerado por IA e não substitui a avaliação, a prescrição e a supervisão presencial do profissional habilitado. Ajuste cada exercício à realidade e aos limites de cada aluno, e interrompa diante de dor.</div></div>`;
 /* BLOCO 2 */
 h+=`<div class="card"><h2>Bloco 2 — Guia Educativo para os Alunos (ODS 4)</h2><pre id="txtAluno">${esc(guiaAluno())}</pre><button class="nopr" onclick="copiar('txtAluno',this)">Copiar para WhatsApp</button></div>`;
 /* BLOCO 3 */
 h+=`<div class="card nopr"><h2>Bloco 3 — Prompt Auditado para Expansão em IA Externa</h2><pre id="txtPrompt">${esc(promptIA())}</pre><button onclick="copiar('txtPrompt',this)">Copiar Prompt</button></div>`;
 $("out").innerHTML=h;$("out").classList.remove("hidden");
 if(rolar)$("out").scrollIntoView({behavior:"smooth"});
}

/* Texto para alunos, linguagem simples e sem jargão médico */
function guiaAluno(){
 const p=plano,m=MODOS[p.modo],d=m.dicas[p.foco];
 return `🌿 *Aula de ${m.aula} — SESC*${p.turma?" ("+p.turma+")":""}\n\nOlá, turma! Hoje nossa aula foi voltada para *${m.focos[p.foco]}*.\n\nO que isso traz para o seu dia a dia: ajuda a ${m.benef[p.foco]}.\n\nRespeitamos o ritmo de cada pessoa. Se sentir dor, avise o professor e faça apenas o que for confortável.\n\n*2 dicas para praticar em casa:*\n1) ${d[0]}\n2) ${d[1]}\n\nAté a próxima aula! 💙\n— Prof(a). ${p.prof}`;
}

/* Prompt blindado com regras de segurança clínica.
   Obs.: nome e ID do professor NÃO entram no prompt (privacidade). */
function promptIA(){
 const p=plano,m=MODOS[p.modo],ban=p.removidos.length?p.removidos.join("; "):"nenhum até o momento";
 return `Atue como assistente de apoio didático para um ${m.papel}. Você NÃO é profissional de saúde e não faz diagnóstico.

CONTEXTO DA AULA
- Modalidade: ${m.aula}
- Perfil da turma: ${m.perfis[p.perfil]}
- Foco principal: ${m.focos[p.foco]}
- Duração: ${p.dur} minutos
- Equipamentos que serão usados hoje (use SOMENTE estes): ${p.equips.map(e=>m.equips[e]).join(", ")}${p.outros?"\n- Outros equipamentos citados pelo professor (use só se fizer sentido e for seguro): "+p.outros:""}
- Restrições declaradas: ${p.restr.length?p.restr.map(k=>(ALERTAS[k]||k).split(":")[0]).join(", "):"nenhuma específica informada"}${p.livre?"\n- Observações do professor: "+p.livre:""}
- Exercícios já excluídos por segurança (não sugerir): ${ban}

REGRAS DE SEGURANÇA OBRIGATÓRIAS
1. ${m.regra1}
2. Para cada exercício, inclua: nome, equipamento, repetições, comando de respiração, regressão e ponto de atenção postural.
3. Em caso de restrição declarada, adapte ou omita o exercício e explique brevemente o motivo.
4. Priorize movimentos controlados, de baixa carga e com opção de apoio.
5. Não prometa cura, tratamento ou resultado terapêutico.
6. Se faltar informação para uma recomendação segura, pergunte antes de sugerir.
7. Finalize lembrando que o plano exige validação e supervisão presencial do profissional habilitado.

TAREFA: crie 3 variações inéditas de plano de aula (aquecimento, parte principal, volta à calma) dentro destas regras, com divisão de tempo.`;
}

/* Copia texto (com alternativa para navegadores sem Clipboard API) */
function copiar(id,btn){
 const txt=$(id).innerText,ok=()=>{const o=btn.textContent;btn.textContent="Copiado ✓";setTimeout(()=>btn.textContent=o,1800)};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(ok).catch(()=>fb());else fb();
 function fb(){const a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(e){alert("Selecione o texto e copie manualmente.")}a.remove()}
}

/* Nova aula: limpa a aula, mas mantém o professor e os equipamentos da unidade */
function limpar(){
 const n=$("prof").value,i=$("idprof").value;
 $("form").reset();
 montarModo();
 $("prof").value=n;$("idprof").value=i;$("data").value=hojeISO();
 $("out").classList.add("hidden");$("out").innerHTML="";plano=null;
 window.scrollTo({top:0,behavior:"smooth"});
}

/* ===== Início: monta o formulário e recupera o professor salvo ===== */
montarModo();
$("data").value=hojeISO();
(function(){const s=lerProf();if(s.n)$("prof").value=s.n;if(s.i)$("idprof").value=s.i})();