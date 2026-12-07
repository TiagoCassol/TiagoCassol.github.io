// Conteúdo do portfólio. Edite os textos aqui.
const USUARIO = "TiagoCassol";

// Contatos: preencha o "url" para o item aparecer no site e no PDF.
// E-mail: "mailto:voce@exemplo.com"; WhatsApp: "https://wa.me/55DDDNUMERO".
const CONTATOS = [
  {nome: "GitHub", texto: "github.com/TiagoCassol", url: "https://github.com/TiagoCassol"},
  {nome: "LinkedIn", texto: "linkedin.com/in/tiago-cassol-47174120b", url: "https://www.linkedin.com/in/tiago-cassol-47174120b/"},
  {nome: "E-mail", texto: "cassoltiago7@gmail.com", url: "mailto:cassoltiago7@gmail.com"},
  {nome: "WhatsApp", texto: "", url: ""},
  {nome: "Instagram", texto: "", url: ""}
];

// Texto de apresentação: reescreva com as suas palavras.
const APRESENTACAO = [
  "Sou Tiago Cassol, de Porto Alegre. Estudo Análise e Desenvolvimento de Sistemas na UniSenac e tenho experiência em suporte de software: atendi clientes, implantei sistemas e treinei quem ia usá-los.",
  "No suporte, vejo de perto onde as pessoas travam em um sistema. Nos meus projetos, estou do outro lado: programo sites e sistemas em PHP, JavaScript, Java, Python e C#, boa parte deles em equipe."
];

// Experiência e formação, do currículo.
const EXPERIENCIA = [
  ["RK Tecnologia", "Suporte", "Atendimento remoto, treinamento de clientes e de novos colegas, registro de melhorias e correções e redação do manual do sistema."],
  ["Zeta Informática", "Suporte", "Atendimento presencial e remoto, implantação de sistemas, acompanhamento de testes e treinamento de usuários."],
  ["Gerência Distrital de Saúde", "Assistente administrativo", "Atendimento ao público, cartões do SUS e registro de exames em planilhas."]
];
const FORMACAO = [
  ["UniSenac", "Análise e Desenvolvimento de Sistemas", "Desde março de 2023."],
  ["SenacTech", "Técnico em Desenvolvimento de Sistemas", "Março de 2021 a maio de 2023."],
  ["Educx", "Técnico em Informática", "Março de 2017 a março de 2019."]
];
const HABILIDADES = [
  ["Programação", "HTML, CSS, JavaScript, lógica de programação e banco de dados"],
  ["Ferramentas", "APIs com Postman, FileZilla e mRemoteNG"],
  ["Suporte", "Atendimento, treinamento, implantação, documentação e solução de problemas"],
  ["Idiomas", "Português nativo e inglês intermediário avançado"]
];

// Categorias da página Projetos. Repositórios novos entram pela linguagem.
const CATEGORIAS = {
  web: {nome: "Sites e apps web", arte: "janela", c: "#d3e4ff", t: "#0a0c10"},
  programas: {nome: "Programas", arte: "terminal", c: "#7fb2ff", t: "#0a0c10"},
  estudos: {nome: "Estudos", arte: "caderno", c: "#1f6bff", t: "#ffffff"}
};
const CATEGORIA_DE = {
  "detector-de-moedas": "programas", "Tamagotchi4": "programas", "LivrariaDAO": "programas", "E-mask": "programas", "CadastroPessoaCarroDao": "programas", "Cadastro-Pessoa-e-Carro": "programas",
  "vingadores": "estudos", "CARDAPIO-PRO": "estudos", "QualidadeDeSoftware": "estudos", "Desenvolvimento_de_servicos_e_API": "estudos", "Algoritmo_e_Estrutura_de_dados": "estudos", "POO_Java": "estudos", "Data_bases": "estudos", "curriculo-jair": "estudos", "Stech-Revisao": "estudos", "mConsoleToJFrame": "estudos"
};
const LINGUAGENS_WEB = ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Vue", "C#", "Blade"];

// Repositórios que não aparecem no site (vazios ou de tutorial).
const OCULTOS = ["TiagoCassol.github.io", "FrameWork-Web", "Slipe", "github-slideshow"];

// Destaques da página inicial e do PDF, em ordem (o primeiro fica maior).
// Cada nome precisa ter um item em DESTAQUES, logo abaixo.
const PRINCIPAIS = ["papoderesponsalaravel", "TheCode", "detector-de-moedas"];

// Projetos com ilustração e página detalhada: "arte" é o nome da ilustração em app.js.
const DESTAQUES = {
  "TVS_web_framework": {titulo: "Beach Tennis", arte: "quadra", c: "#7fb2ff", t: "#0a0c10", tec: "C#, Vue, TypeScript",
    texto: "Sistema de reservas de quadras para um clube de beach tennis, com agenda pública para clientes e área de gestão.",
    itens: ["API em C# com Entity Framework, dividida em Domain, Application e Infrastructure", "Front-end em Vue e TypeScript, com telas de agenda, reservas, clientes e quadras", "Testes automatizados na API e no front-end"]},
  "Projeto-Desenvolvimento-Web": {titulo: "The Closet", arte: "cabide", c: "#0b2f9e", t: "#ffffff", tec: "HTML, CSS, JavaScript",
    texto: "Front-end de uma loja virtual de moda masculina: roupas, calçados, acessórios e perfumes. Feito com Fabiano Mello e Simon Tsui.",
    itens: ["Vitrines com filtro e ordenação", "Páginas de produto, checkout e contato com validação de formulário", "Layout responsivo"]},
  "CarHome": {titulo: "CarHome", arte: "carro", c: "#1f6bff", t: "#ffffff", tec: "React, TypeScript",
    texto: "Aplicação de catálogo de carros feita em React, com cadastro e edição de veículos.",
    itens: ["React 19 com React Router e Vite", "Requisições com Axios", "Carrossel de marcas, login e formulários de cadastro e edição"]},
  "TheCode": {titulo: "TheCode", arte: "letras", c: "#d3e4ff", t: "#0a0c10", tec: "JavaScript, HTML, CSS",
    texto: "Site com três jogos no navegador: CodeQuiz, CodeTerm e CodeText.",
    itens: ["CodeQuiz: perguntas e respostas", "CodeTerm: jogo de palavras", "CodeText: jogo de texto com um servidor em JavaScript"]},
  "detector-de-moedas": {titulo: "Detector de moedas", arte: "moeda", c: "#0b2f9e", t: "#ffffff", tec: "Python, Keras",
    texto: "Reconhecimento de moedas brasileiras por imagem, com um modelo Keras treinado.",
    itens: ["Imagens de moedas de 25 centavos, 50 centavos e 1 real", "Modelo já treinado incluído no repositório"]},
  "papoderesponsalaravel": {titulo: "Papo de Responsa", arte: "balao", c: "#7fb2ff", t: "#0a0c10", tec: "Laravel, PHP",
    texto: "Sistema para o Papo de Responsa, programa de prevenção da Polícia Civil do Rio Grande do Sul que conversa com jovens nas escolas.",
    itens: ["Versão em Laravel do projeto feito antes em PHP", "Site público, solicitações e painel administrativo", "Autenticação com Fortify e Jetstream"]},
  "Tamagotchi4": {titulo: "Tamagotchi", arte: "pet", c: "#7fb2ff", t: "#0a0c10", tec: "Java",
    texto: "Bichinho virtual em Java, desenvolvido como projeto integrador.",
    itens: ["Documentação completa do projeto no repositório"]},
  "LivrariaDAO": {titulo: "Livraria", arte: "livros", c: "#1f6bff", t: "#ffffff", tec: "Java, SQL",
    texto: "Sistema de livraria em Java com cadastro de clientes, editoras e livros, além do registro de vendas.",
    itens: ["Padrão DAO com fábricas e camada de serviços", "Banco de dados com script SQL incluído"]}
};

// Descrições dos demais repositórios (a do GitHub, se existir, tem prioridade).
const TEXTOS = {
  "vingadores": "Página em HTML e CSS com tema dos Vingadores.",
  "CARDAPIO-PRO": "Roteiro e documentação do projeto Cardápio Pro.",
  "QualidadeDeSoftware": "Trabalho de qualidade de software, com testes sobre a loja Kitter.",
  "teste_de_software": "Loja virtual Kitter em PHP, com carrinho, login e checkout.",
  "Desenvolvimento_de_servicos_e_API": "Exercícios de serviços e APIs: AJAX, JSON, XML e REST com MySQL.",
  "Algoritmo_e_Estrutura_de_dados": "Exercícios de algoritmos, estruturas de dados e orientação a objetos.",
  "POO_Java": "Exercício de orientação a objetos em Java.",
  "Data_bases": "Procedures em SQL.",
  "patas-do-bem": "Site Patas do Bem.",
  "curriculo-jair": "Currículo em HTML e CSS.",
  "CadastroPessoaCarroDao": "Cadastro de pessoas e carros com o padrão DAO.",
  "Cadastro-Pessoa-e-Carro": "Cadastro de pessoas e carros em Java.",
  "mConsoleToJFrame": "Aplicação Java de console convertida para interface gráfica."
};

// Projetos com versão publicada.
const SITES = {
  "patas-do-bem": "https://tiagocassol.github.io/patas-do-bem/",
  "curriculo-jair": "https://tiagocassol.github.io/curriculo-jair/"
};

// Projetos seus em contas de outras pessoas.
const EXTRAS = [{name: "Projeto-Desenvolvimento-Web", language: "HTML", pushed_at: "2026-12-05", url: "https://github.com/fabianomello38/Projeto-Desenvolvimento-Web"}];

// Cópia de segurança (06/12/2026), usada se a API do GitHub não responder.
const COPIA = [
  ["TVS_web_framework","C#","2026-12-04"],["vingadores","HTML","2026-08-19"],["CARDAPIO-PRO",null,"2026-04-17"],["CarHome","TypeScript","2025-12-03"],
  ["detector-de-moedas","Python","2024-12-08"],["papoderesponsalaravel","PHP","2024-12-02"],["QualidadeDeSoftware","HTML","2024-10-24"],
  ["PapoDeResponsa","PHP","2024-10-21","Programa de prevenção da Polícia Civil do Rio Grande do Sul: primeira versão do sistema, em PHP."],
  ["teste_de_software","HTML","2024-10-15"],["TheCode","JavaScript","2024-07-30"],["Desenvolvimento_de_servicos_e_API","JavaScript","2024-07-30"],
  ["Algoritmo_e_Estrutura_de_dados","Python","2024-07-17"],["POO_Java","Java","2024-04-11"],["Data_bases",null,"2024-03-31"],["patas-do-bem","HTML","2023-09-01"],
  ["Tamagotchi4","Java","2023-02-27"],["curriculo-jair","HTML","2022-08-19"],["LivrariaDAO","Java","2022-07-25"],["CadastroPessoaCarroDao",null,"2022-06-30"],
  ["Stech-Revisao","Java","2022-05-26","Aplicação Java de revisão da turma do Senac Tech."],["Cadastro-Pessoa-e-Carro","Java","2022-03-21"],["mConsoleToJFrame","Java","2022-03-13"],
  ["E-mask","Java","2021-10-26","Projeto sobre o uso da máscara, realizado no Senac."]
].map(([name, language, pushed_at, description]) => ({name, language, pushed_at, description}));
