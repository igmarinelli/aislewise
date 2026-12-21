const $ = (s) => document.querySelector(s),
  icon = (n) =>
    `<svg class="icon" aria-hidden="true"><use href="i.svg#${n}"/></svg>`,
  esc = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  norm = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replaceAll("-", " ");
// Indices 0..6 are US stores (preserved for existing saved trips); 7..13 are Brazilian chains.
const stores = [
  ["Publix", "#087942", "us"],
  ["Sprouts", "#417420", "us"],
  ["Whole Foods", "#00674b", "us"],
  ["Trader Joe’s", "#b42a25", "us"],
  ["Kroger", "#0754a5", "us"],
  ["ALDI", "#005192", "us"],
  ["Safeway", "#bf1627", "us"],
  ["Pão de Açúcar", "#006837", "br"],
  ["Carrefour", "#004e9e", "br"],
  ["Assaí", "#c74b08", "br"],
  ["Atacadão", "#167a3b", "br"],
  ["Mercado Extra", "#c4161c", "br"],
  ["Oba Hortifruti", "#417420", "br"],
  ["Supermercados BH", "#0b4a99", "br"],
];
const departments = [
  "Bakery",
  "Meat",
  "Dairy",
  "Produce",
  "Pantry",
  "Snacks",
  "Drinks",
  "Frozen",
  "Household",
  "Deli",
  "Seafood",
  "Prepared foods",
  "Bulk",
  "Wellness",
  "Alcohol",
];
const departmentsPt = [
  "Padaria",
  "Açougue",
  "Laticínios",
  "Hortifruti",
  "Mercearia",
  "Biscoitos e snacks",
  "Bebidas",
  "Congelados",
  "Casa e utilidades",
  "Frios e embutidos",
  "Peixaria",
  "Rotisseria",
  "A granel",
  "Saudáveis e suplementos",
  "Adega e alcoólicos",
];
const marks = [
  "croissant",
  "beef",
  "milk",
  "apple",
  "wheat",
  "cookie",
  "cup-soda",
  "snowflake",
  "spray-can",
  "shopping-basket",
  "store",
  "shopping-cart",
  "wheat",
  "store",
  "cup-soda",
];
const rules = [
  [
    7,
    "🍦ice cream,sorvete,picole,acai|🧊frozen,congelado,congelada,popsicle,sorbet,gelato,ice cubes,gelo,polpa de fruta,nuggets,empanado",
  ],
  [
    11,
    "🍱rotisserie,rotisseria,prepared foods,prepared meals,hot bar,sushi,sashimi,temaki,ready meal,salad bar,frango assado,comida pronta,marmita,prato pronto,salada pronta,sanduiche pronto,empadao,torta salgada,quiche,coxinha,esfiha pronta",
  ],
  [12, "🥜bulk,loose nuts,a granel,granel,semente de girassol,semente de abobora,gergelim"],
  [
    13,
    "💊vitamin,vitamina,multivitamin,multivitaminico,supplement,suplemento,probiotic,probiotico,fish oil,oleo de peixe,protein powder,whey,whey protein,creatina,colageno,omega 3,magnesium,magnesio,melatonin,melatonina,bcaa,glutamina",
  ],
  [
    9,
    "🥪deli,hummus,homus,cold cuts,frios,lunch meat,sliced turkey,peito de peru,blanquet,sliced ham,presunto,mortadela,salami,salame,prosciutto,parma,pastrami,copa lombo,lombo defumado,pate,antepasto",
  ],
  [
    4,
    "🫙wine vinegar,vinagre de vinho,cooking wine,vinho culinario,fish sauce,molho de peixe,canned tuna,atum em lata,olive oil,azeite",
  ],
  [
    6,
    "🧃ginger beer,root beer,non-alcoholic,sem alcool,cerveja zero,zero alcool",
  ],
  [
    14,
    "🍷wine,vinho,espumante,prosecco,champagne,champanhe,cidra,sidra|🍺beer,cerveja,chopp,chope,lager,pilsen,ipa|🥃vodka,vodca,whiskey,whisky,uisque,tequila,gin,gim,rum,cachaca,pinga,licor,aperol,campari,vermute,saque,hard seltzer,bourbon,merlot,chardonnay,cabernet,malbec",
  ],
  [
    10,
    "🐟seafood,frutos do mar,fish,peixe,salmon,salmao,shrimp,prawns,camarao,tuna,atum,tilapia,bacalhau,merluza,pescada,linguado,robalo,dourado,pintado,tambaqui,tainha,scallop,lobster,lagosta,oyster,ostra,crab,caranguejo,siri,halibut,cod,lula,polvo,marisco,mexilhao,kani",
  ],
  [
    8,
    "🧻paper,papel,tissue,toilet|🧼soap,sabao,sabonete,shampoo,xampu,detergent,detergente,toothbrush,toothpaste,bleach,agua sanitaria,trash,lixo,cleaner,sponge,esponja,diaper,fralda,foil,pet food,dog food,cat food,racao,vassoura,rodo,balde,pano de chao,prendedor,fosforo,vela,pilha,lampada,inseticida,repelente",
  ],
  [
    4,
    "🥜peanut butter,nut butter,pasta de amendoim|🫙sauce,molho,oil,oleo,azeite,vinegar,vinagre,jam,geleia,canned,enlatado,conserva,broth,caldo,honey,mel,syrup,salsa",
  ],
  [
    6,
    "💧water,agua,seltzer|🧃juice,suco,nectar,soda,cola,refrigerante,refri,guarana,lemonade,limonada,kombucha,energetico,isotonico|☕coffee,cafe,tea,cha|🍷wine,vinho,beer,cerveja",
  ],
  [
    2,
    "🥛milk,leite,cream,creme de leite,nata,kefir,yakult,leite fermentado,bebida lactea,toddynho|🥚egg,ovo|🧀cheese,queijo,mussarela,mucarela,cheddar,mozzarella,parmesao,gorgonzola,provolone,ricota,cottage,catupiry,requeijao,polenguinho|🧈butter,manteiga,margarina,ghee|🥣yogurt,yoghurt,iogurte,coalhada,danoninho,petit suisse,chantilly",
  ],
  [
    0,
    "🍞bread,pao,sourdough,loaf,toast,torrada,bun,roll,bisnaguinha,brioche,ciabatta,pao de forma,pao frances,pao integral,pao sirio,pao australiano,pao de queijo|🥖baguette,baguete|🥯bagel|🥐croissant,pastry,muffin,cake,bolo,broa,sonho,cuca,rosca,panetone,donut,tortilla,wrap,rap10,esfiha,folhado",
  ],
  [
    1,
    "🍗chicken,frango,galinha,coxa,sobrecoxa,sassami,turkey,peru,chester,poultry|🥩meat,carne,steak,bife,pork,porco,suina,lombo,bisteca,pernil,panceta,costelinha,beef,boi,bovina,picanha,alcatra,patinho,coxao,acem,musculo,contrafile,file mignon,maminha,fraldinha,costela,cupim,lagarto,paleta,lamb,cordeiro,ham,figado,moela,coracao de frango|🥓bacon,sausage,linguica,calabresa,toscana,salsicha,hamburguer|🐟fish,peixe,tuna,salmon,salmao,shrimp,camarao",
  ],
  [
    5,
    "🍪cookie,biscuit,biscoito,bolacha,wafer|🍫chocolate,candy,bala,bombom,pacoca|🍿popcorn,pipoca|🥨chip,cracker,pretzel,snack,salgadinho,nuts,almonds,amendoim,castanha",
  ],
  [
    4,
    "🍝pasta,macarrao,spaghetti,espaguete,noodle,penne|🍚rice,arroz,flour,farinha,fuba,farofa,polvilho,tapioca,sugar,acucar,salt,sal,cereal,oatmeal,oats,aveia,spice,tempero,peppercorn,baking,fermento,beans,feijao,lentil,lentilha,quinoa",
  ],
  [
    3,
    "🍌banana|🥑avocado,abacate|🍎apple,maca|🍓strawberr,morango|🫐berr,blueberr,raspberr,mirtilo,framboesa,amora|🍇grape,uva|🍊orange,laranja,tangerina,mexerica,bergamota,ponkan|🍋lemon,lime,limao|🍅tomato,tomate|🥦broccoli,brocolis,couve flor|🥕carrot,cenoura|🥔potato,batata,mandioca,aipim,macaxeira,mandioquinha,inhame|🧅onion,cebola|🥬lettuce,alface,kale,couve,spinach,espinafre,salad,salada,greens,verdura,cabbage,repolho,rucula,agriao,acelga,chicoria,escarola,almeirao,herb,cheiro verde,salsinha,cebolinha,cilantro,coentro,basil,manjericao,hortela,alecrim,tomilho|🥒cucumber,pepino,zucchini,abobrinha,chuchu,quiabo,jilo,vagem,maxixe,berinjela|🫑pepper,pimentao,pimenta|🧄garlic,alho|🍄mushroom,cogumelo,shimeji,shiitake|🍑fruit,fruta,vegetable,legume,pear,pera,peach,pessego,nectarina,mango,manga,melon,melao,melancia,pineapple,abacaxi,mamao,maracuja,goiaba,caju,caqui,ameixa,figo,jabuticaba,pitaya,acerola,coco verde,carambola,beterraba,abobora,moranga,cabotia,gengibre,rabanete,nabo,corn,celery,salsao,aipo,kiwi",
  ],
];
// Related shelf families, in suggested shopping order. Not physical aisle claims.
// [enName, emoji, enSignHint, phrases, ptName, ptSignHint]
const clusters = [
  [
    "Pasta & sauces",
    "🍝",
    "Pasta · Italian foods",
    "pasta|spaghetti|penne|fusilli|macaroni|rigatoni|farfalle|linguine|fettuccine|orzo|lasagna|tagliatelle|rotini|marinara|pesto|alfredo|bolognese|mac and cheese|mac & cheese|tomato sauce|ravioli|tortellini|gnocchi|noodle|macarrao|espaguete|parafuso|talharim|lasanha|nhoque|capeletti|canelone|miojo|lamen|macarrao instantaneo|massa seca|molho de tomate|molho pronto|extrato de tomate|passata|polpa de tomate|molho branco|molho pesto|molho bolonhesa",
    "Massas e molhos",
    "Massas · Molhos de tomate",
  ],
  [
    "Canned goods",
    "🥫",
    "Canned vegetables · Beans",
    "corn|sweetcorn|canned vegetables|canned peas|canned carrots|canned mushrooms|canned potatoes|canned green beans|black beans|pinto beans|kidney beans|baked beans|refried beans|white beans|chickpeas|garbanzo|cannellini|canned beans|beans|crushed tomatoes|diced tomatoes|canned tomatoes|whole peeled tomatoes|tomato paste|artichoke hearts|canned pumpkin|milho em lata|milho verde em lata|milho verde|milho conserva|milho|ervilha em lata|ervilha conserva|seleta de legumes|palmito|aspargo|grao de bico em lata|grao de bico conserva|feijao em lata|tomate pelado|tomate seco|azeitona|picles|alcaparra|pepino em conserva|champignon em conserva|cogumelo em conserva|enlatado|conserva",
    "Enlatados e conservas",
    "Milho · Ervilha · Conservas",
  ],
  [
    "Rice & grains",
    "🍚",
    "Rice · Grains · Dry beans",
    "rice|basmati|quinoa|couscous|barley|bulgur|farro|polenta|lentils|split peas|millet|dried beans|wild rice|arroz|arroz branco|arroz integral|arroz parboilizado|arroz arboreo|arroz japones|feijao|feijao carioca|feijao preto|feijao fradinho|feijao branco|feijao manteiguinha|lentilha|grao de bico|ervilha seca|ervilha partida|quinua|cuscuz|fuba|farofa|farinha de mandioca|farinha de milho|canjica|canjiquinha|trigo para kibe|trigo para quibe|painco|cevada|soja em grao",
    "Arroz, feijão e grãos",
    "Arroz · Feijão · Farofas · Grãos",
  ],
  [
    "Soups & broth",
    "🍲",
    "Soup · Stock · Broth",
    "soup|broth|stock|bouillon|chowder|bisque|canned chili|sopa|caldo|caldo knorr|caldo de galinha|caldo de carne|caldo de legumes|creme de cebola|sopa instantanea|cup noodles",
    "Sopas e caldos",
    "Sopas · Caldos · Cremes",
  ],
  [
    "Canned fish & meat",
    "🐟",
    "Canned seafood · Tuna",
    "canned tuna|tinned fish|sardines|canned salmon|canned chicken|spam|anchovies|tuna cans|atum em lata|atum solido|atum ralado|sardinha em lata|sardinha|anchova|aliche|carne em lata|fiambre|salsicha em lata",
    "Atum e sardinha",
    "Atum · Sardinha · Peixes em lata",
  ],
  [
    "International",
    "🍜",
    "Asian foods · Latin foods",
    "ramen|udon|soba|rice noodles|soy sauce|tamari|fish sauce|teriyaki|sriracha|coconut milk|curry paste|miso paste|taco shells|taco seasoning|enchilada sauce|salsa|nori|hoisin|gochujang|shoyu|molho shoyu|molho ingles|tare|misso|wasabi|alga nori|bifum|harusame|yakisoba|macarrao para yakisoba|curry|oleo de gergelim|gengibre em conserva|tortilha|nachos|guacamole",
    "Oriental e importados",
    "Oriental · Mexicana · Importados",
  ],
  [
    "Oils & dressings",
    "🫒",
    "Cooking oils · Vinegar · Dressings",
    "oil|vinegar|vinaigrette|dressing|ranch|balsamic|cooking spray|azeite|azeite de oliva|oleo|oleo de soja|oleo de girassol|oleo de canola|oleo de milho|oleo de coco|banha|vinagre|vinagre balsamico|vinagre de maca|molho para salada|molho caesar|molho italiano",
    "Azeites, óleos e vinagres",
    "Azeite · Óleo · Vinagre",
  ],
  [
    "Condiments",
    "🍯",
    "Ketchup · Mustard · Pickles",
    "ketchup|mustard|mayonnaise|mayo|barbecue sauce|bbq sauce|hot sauce|pickles|olives|relish|capers|worcestershire|aioli|catchup|mostarda|maionese|barbecue|molho barbecue|molho de pimenta|molho de alho|molho tartaro|molho rose|molho madeira|chimichurri",
    "Condimentos e molhos",
    "Ketchup · Mostarda · Maionese",
  ],
  [
    "Herbs & spices",
    "🧂",
    "Spices · Seasonings",
    "salt|black pepper|ground pepper|peppercorn|cinnamon|paprika|cumin|nutmeg|garlic powder|onion powder|chili powder|turmeric|oregano|seasoning|dried herbs|spice|bay leaves|cayenne|pepper flakes|sal|sal grosso|sal fino|sal rosa|sal marinho|pimenta do reino|pimenta calabresa|canela|paprica|cominho|noz moscada|acafrao|curcuma|tempero|tempero pronto|sazon|alho em po|cebola em po|louro|folha de louro|cravo|erva doce|colorau|urucum|bicarbonato|lemon pepper|ervas finas|manjerona|tomilho seco|alecrim seco",
    "Temperos e especiarias",
    "Sal · Temperos · Ervas secas",
  ],
  [
    "Baking",
    "🧁",
    "Flour · Sugar · Baking supplies",
    "flour|sugar|baking|yeast|cake mix|brownie mix|frosting|vanilla extract|chocolate chips|cocoa powder|cornstarch|corn starch|cornmeal|corn meal|corn syrup|molasses|evaporated milk|condensed milk|breadcrumbs|panko|farinha de trigo|farinha|acucar|acucar cristal|acucar refinado|acucar mascavo|acucar demerara|adocante|fermento|fermento em po|fermento biologico|mistura para bolo|massa de bolo|baunilha|essencia de baunilha|cacau em po|chocolate em po|achocolatado|nescau|toddy|amido de milho|maizena|maisena|polvilho|polvilho doce|polvilho azedo|tapioca|goma de tapioca|leite condensado|creme de leite|coco ralado|leite de coco|leite em po|leite ninho|farinha de rosca|farinha panko|gelatina|pudim|chantilly em po|granulado|gotas de chocolate|cobertura de chocolate|melado",
    "Farinhas, açúcar e doces",
    "Farinha · Açúcar · Leite condensado",
  ],
  [
    "Breakfast",
    "🥣",
    "Cereal · Oatmeal · Pancakes",
    "cereal|granola|oats|oatmeal|muesli|corn flakes|cornflakes|pancake mix|maple syrup|grits|cheerios|cereais|aveia|farelo de aveia|flocos de aveia|sucrilhos|mistura para panqueca|barra de cereal|barrinha de cereal|linhaca|chia|neston|mucilon|farinha lactea",
    "Matinais e cereais",
    "Aveia · Granola · Cereais",
  ],
  [
    "Spreads & fruit",
    "🥜",
    "Nut butter · Jam · Canned fruit",
    "peanut butter|nut butter|almond butter|cashew butter|tahini|jam|jelly|marmalade|honey|nutella|applesauce|canned pineapple|canned peaches|fruit cups|pasta de amendoim|manteiga de amendoim|tahine|geleia|doce de leite|goiabada|marmelada|bananada|mel|creme de avela|pessego em calda|abacaxi em calda|fruta em calda|figo em calda|ameixa seca",
    "Geleias, pastas e doces",
    "Geleia · Pasta de amendoim · Doce de leite",
  ],
  [
    "Coffee & tea",
    "☕",
    "Coffee · Tea · Cocoa",
    "coffee|espresso|tea|matcha|hot chocolate|k cups|k-cups|cafe|cafe em po|cafe em grao|cafe soluvel|capsula de cafe|filtro de cafe|coador de cafe|cha|cha mate|erva mate|chimarrao|terere|cappuccino|capuccino|cha verde|cha de camomila|cha preto",
    "Café e chás",
    "Café · Cápsulas · Chás · Filtros",
  ],
  [
    "Chips & crackers",
    "🥨",
    "Chips · Popcorn · Crackers",
    "chip|cracker|popcorn|pretzel|cheetos|doritos|puffs|rice cakes|tortilla chips|salgadinho|batata chips|batata palha|ruffles|lays|pringles|fandangos|torcida|pipoca|milho de pipoca|pipoca de microondas|biscoito agua e sal|cream cracker|club social|biscoito salgado|bolacha salgada|torradinha|biscoito de polvilho|biscoito de arroz|amendoim japones",
    "Salgadinhos e biscoitos",
    "Batata chips · Salgadinhos · Pipoca",
  ],
  [
    "Bars & nuts",
    "🥜",
    "Snack bars · Nuts · Dried fruit",
    "granola bar|protein bar|energy bar|trail mix|almonds|peanuts|cashews|nuts|walnuts|pecans|pistachios|raisins|dried fruit|dried mango|dates|jerky|castanha|castanha de caju|castanha do para|amendoa|amendoim|nozes|noz|pistache|avela|macadamia|mix de castanhas|uva passa|damasco|tamara|fruta seca|frutas secas|barra de proteina|barrinha de proteina",
    "Castanhas e frutas secas",
    "Castanhas · Amendoim · Barrinhas",
  ],
  [
    "Cookies & candy",
    "🍪",
    "Cookies · Chocolate · Candy",
    "cookie|candy|chocolate|marshmallow|gummies|oreos|biscuits|biscoito|bolacha|biscoito recheado|bolacha recheada|wafer|barra de chocolate|bombom|sonho de valsa|bala|chiclete|pirulito|pacoca|pe de moleque|mariola|suspiro|jujuba|fini|goma de mascar|ovo de pascoa",
    "Biscoitos e chocolates",
    "Biscoitos · Chocolates · Balas",
  ],
  [
    "Water & soda",
    "💧",
    "Water · Sparkling drinks · Soda",
    "water|seltzer|soda|cola|coke|sprite|pepsi|ginger ale|tonic|root beer|ginger beer|sparkling water|sports drink|agua|agua mineral|agua com gas|agua sem gas|agua tonica|tonica|refrigerante|refri|guarana|coca cola|coca|fanta|soda limonada|sukita|kuat|h2oh|schweppes|energetico|red bull|monster|isotonico|gatorade|powerade",
    "Água e refrigerantes",
    "Água · Refrigerantes · Guaraná",
  ],
  [
    "Juice & drinks",
    "🧃",
    "Juice · Fruit drinks",
    "juice|lemonade|fruit punch|sports drinks|suco|suco de laranja|suco de uva|suco integral|nectar|agua de coco|cha gelado|matte leao|ice tea|limonada|kombucha|refresco|tang",
    "Sucos e bebidas",
    "Sucos · Água de coco · Chás prontos",
  ],
  [
    "Baby care",
    "🍼",
    "Baby food · Diapers",
    "baby food|diaper|baby wipes|infant formula|baby formula|fralda|lenco umedecido|papinha|formula infantil|leite nan|aptamil|pomada de assadura|pomada para assadura|shampoo infantil|sabonete infantil|mamadeira|chupeta",
    "Bebê e infantil",
    "Fraldas · Lenços · Papinhas",
  ],
  [
    "Pet supplies",
    "🐾",
    "Pet food · Cat litter",
    "dog food|cat food|pet food|cat litter|dog treats|cat treats|kibble|racao|racao de cachorro|racao de gato|racao para caes|racao para gatos|areia de gato|areia sanitaria|petisco de cachorro|petisco de gato|sache de gato|sache de cachorro|tapete higienico",
    "Pet shop",
    "Ração · Areia · Petiscos",
  ],
  [
    "Paper & storage",
    "🧻",
    "Paper goods · Food storage",
    "toilet paper|tissue|paper towel|napkin|foil|parchment|plastic wrap|trash bags|ziplock|ziploc|sandwich bags|paper plates|papel higienico|papel toalha|guardanapo|lenco de papel|papel aluminio|papel manteiga|filme pvc|plastico filme|saco de lixo|saco plastico|saquinho|zip lock|copo descartavel|prato descartavel|talher descartavel|marmita descartavel",
    "Papéis e descartáveis",
    "Papel higiênico · Papel toalha · Sacos",
  ],
  [
    "Cleaning & laundry",
    "🧽",
    "Laundry · Dish soap · Cleaners",
    "dish soap|dishwasher|laundry|detergent|bleach|cleaner|sponge|dryer sheets|disinfectant|fabric softener|detergente|sabao em po|sabao liquido|sabao em pedra|sabao de coco|amaciante|agua sanitaria|candida|cloro|alvejante|desinfetante|multiuso|veja multiuso|limpa vidro|limpa forno|desengordurante|lustra moveis|cera|esponja|bucha|bombril|la de aco|palha de aco|lava loucas|pastilha lava loucas|tira manchas|vanish|sapolio|alcool 70|alcool em gel|alcool|soda caustica|inseticida|sbp|pano de limpeza|perfex|flanela|luva de limpeza",
    "Limpeza e lavanderia",
    "Sabão em pó · Amaciante · Detergente",
  ],
  [
    "Personal care",
    "🧴",
    "Bath · Hair · Dental care",
    "shampoo|conditioner|body wash|soap|toothbrush|toothpaste|deodorant|lotion|sunscreen|razor|floss|mouthwash|tampon|pads|xampu|condicionador|sabonete|sabonete liquido|creme dental|pasta de dente|escova de dente|fio dental|enxaguante bucal|desodorante|antitranspirante|hidratante|creme hidratante|protetor solar|filtro solar|barbeador|gilete|lamina de barbear|espuma de barbear|absorvente|absorvente interno|cotonete|algodao|acetona|agua micelar|agua oxigenada|oleo corporal|oleo capilar|creme de pentear|mascara capilar|curativo|band aid|repelente",
    "Higiene pessoal",
    "Shampoo · Sabonete · Creme dental",
  ],
  [
    "Plant proteins",
    "🌱",
    "Refrigerated · Plant-based foods",
    "tofu|tempeh|seitan|plant based meat|vegan sausage|vegan cheese|carne vegetal|hamburguer vegetal|proteina de soja|pts|queijo vegano|linguica vegetal|leite vegetal|leite de aveia|leite de amendoa|leite de soja|leite de castanha",
    "Plant-based e vegetarianos",
    "Tofu · Leites vegetais · Veganos",
  ],
  [
    "Chilled pasta",
    "🍝",
    "Refrigerated pasta · Deli",
    "fresh pasta|fresh ravioli|fresh tortellini|refrigerated pasta|chilled pasta|massa fresca|massa de pastel|massa de lasanha fresca|massa de pizza|ravioli fresco|capeletti fresco|nhoque fresco|massa folhada",
    "Massas frescas",
    "Massas frescas · Massa de pastel",
  ],
];
const base = departments.length;
clusters.forEach(([name, , , , ptName]) => {
  departments.push(name);
  departmentsPt.push(ptName);
  marks.push("shopping-basket");
});
const plural = (word) =>
  word.endsWith("ao")
    ? word.slice(0, -2) + "(?:ao|oes|aes|aos)"
    : word + (word.endsWith("berr") ? "" : "(?:s|es)?");
const matchers = clusters
  .flatMap(([, emoji, , phrases], i) =>
    phrases.split("|").map((word) => ({
      regex: new RegExp("\\b" + plural(word) + "\\b", "i"),
      length: word.length,
      d: i + base,
      emoji,
    })),
  )
  .sort((a, b) => b.length - a.length);
function recognize(name) {
  const t = norm(name);
  if (/\b(coffee beans|espresso beans|cafe em grao|grao de cafe)\b/.test(t))
    return { d: base + 12, emoji: "☕" };
  if (/\b(corn chips|tortilla chips|milho de pipoca)\b/.test(t))
    return { d: base + 13, emoji: "🥨" };
  if (
    /\b(frozen|congelad[oa]s?|ice cream|sorvete|gelato|popsicle|picole|sorbet|acai|polpa de fruta|nuggets)\b/.test(
      t,
    )
  )
    return { d: 7, emoji: /\b(corn|milho)\b/.test(t) ? "🌽" : "🧊" };
  if (
    /\b(fresh (sweet )?corn|corn (on the cob|cobs?|ears?)|ears? of (sweet )?corn|corn on cob|espigas? de milho|milho na espiga|milho fresco)\b/.test(
      t,
    )
  )
    return { d: 3, emoji: "🌽" };
  if (/\b(corn tortillas?|corn bread|cornbread|broa de milho)\b/.test(t))
    return { d: 0, emoji: "🫓" };
  if (/\b(p(?:ao|aes) de queijo)\b/.test(t)) return { d: 0, emoji: "🥐" };
  if (
    /\b(bolo|bolos)\b/.test(t) &&
    !/(mistura|massa|forma|farinha)/.test(t)
  )
    return { d: 0, emoji: "🍰" };
  if (/\bcreme de leite fresco\b/.test(t)) return { d: 2, emoji: "🥛" };
  if (/\b(atum fresco|file de atum|sardinha fresca)\b/.test(t))
    return { d: 10, emoji: "🐟" };
  if (
    /\b(green beans|green onions|fresh basil|fresh oregano|fresh herbs|sugar snap peas|sweet peas|snap peas|peppers|peas|vagem|ervilha fresca|ervilha torta|manjericao|salsinha|cebolinha|cheiro verde|coentro|hortela|salsa fresca)\b/.test(
      t,
    ) &&
    !/(canned|tinned|dried|split|em lata|enlatad|conserva|seca|desidratad)/.test(
      t,
    )
  )
    return { d: 3, emoji: "🫛" };
  if (isBR() && /^salsa$/.test(t)) return { d: 3, emoji: "🌿" };
  if (/\b(dry|dried) (\w+ )?(beans|chickpeas|lentils)\b/.test(t))
    return { d: base + 2, emoji: "🫘" };
  if (/\b(feijao|grao de bico|ervilha)\b.*\b(em lata|enlatad|conserva)\b/.test(t))
    return { d: base + 1, emoji: "🥫" };
  if (
    /\b(bulk|granel|vitamins?|vitaminas?|fish oil|oleo de peixe|protein powder|whey|creatina|rotisserie|rotisseria|frango assado|sushi|deli|frios|pasta salad|cold cuts|peito de peru|presunto|mortadela|coffee creamer|cream cheese|peanut butter cups|wine|vinho|beer|cerveja|chopp|chope)\b/.test(
      t,
    ) &&
    !/(ginger beer|root beer|vinegar|vinagre|cooking wine|vinho culinario|sem alcool|zero alcool)/.test(
      t,
    )
  ) {
    if (t.includes("pasta salad")) return { d: 9, emoji: "🥗" };
    if (t.includes("creamer")) return { d: 2, emoji: "🥛" };
    if (t.includes("butter cups")) return { d: base + 15, emoji: "🍫" };
    return null;
  }
  const match = matchers.find((x) => x.regex.test(t));
  if (match) return { d: match.d, emoji: match.emoji };
  return null;
}
function identify(name) {
  const t = norm(name);
  const known = recognize(name);
  if (known) return known;
  if (/^(fresh |sweet )?corn( on the cob)?$/.test(t))
    return { d: 3, emoji: "🌽" };
  if (
    (/\b(?:can|cans|canned|tinned|enlatado|enlatada|conserva)\b/.test(t) ||
      /\bem lata\b/.test(t)) &&
    !/(soda|beer|cola|seltzer|sparkling|cerveja|refri|refrigerante|guarana|coca|pepsi|sprite|fanta|suco|agua|energetico|tonica|chopp|chope)/.test(
      t,
    )
  )
    return { d: 4, emoji: "🥫" };
  for (const [d, group] of rules)
    for (const rule of group.split("|")) {
      let [emoji, ...keys] = Array.from(rule);
      if (
        keys
          .join("")
          .split(",")
          .some((k) => new RegExp("\\b" + plural(k) + "\\b", "i").test(t))
      )
        return { d, emoji };
    }
  return { d: -1, emoji: "🛍️" };
}
const sampleUs = `3x bananas
2 avocados
Whole milk
Sourdough bread
Chicken breast
6 eggs
Frozen peas
Baby spinach
Dry pasta x2
Marinara sauce
Corn
Black beans`;
const sampleBr = `6x bananas
2 tomates
Alface crespa
Leite integral
1 dúzia de ovos
Pão francês
1 kg de peito de frango
Arroz
Feijão carioca
2x macarrão espaguete
Molho de tomate
2 latas de milho verde
Ervilha congelada
Detergente`;
const beverageCanRe =
  /(soda|beer|cola|seltzer|sparkling|cerveja|refri|refrigerante|guarana|coca|pepsi|sprite|fanta|suco|agua|energetico|tonica|chopp|chope)/i;
const splitRaw = (s) =>
  s
    .replace(
      /(^|[;\n,]\s*)(\d+),(\d+\s*(?:kg|quilos?|kilos?|g|gramas?|mg|ml|l|liters?|litros?|lbs?|oz)\b)/gi,
      "$1$2\0$3",
    )
    .split(/[,;\n]/)
    .map((x) => x.replaceAll("\0", ","));
function parse(raw) {
  return splitRaw(raw)
    .map((x) =>
      x
        .trim()
        .replace(/^(?:[-*•]|\d+[.)])\s+/, "")
        .replace(/^\[ \]\s*/, ""),
    )
    .filter(Boolean)
    .map((line) => {
      const hint = line.match(
        /\s*(?:[-–—@(]\s*)?(?:aisle|corredor|g[oô]ndola)\s*(?:#|n[°º.]?\s*)?([1-9]\d{0,2})\)?\s*$/i,
      );
      const explicit = hint && hint.index > 0 ? Number(hint[1]) : null;
      if (explicit) line = line.slice(0, hint.index).trim();
      const pre = line.match(
          /^(\d+(?:[.,]\d+)?(?:\/\d+)?)(?:\s*[x×]\s*|\s+)(.+)$/i,
        ),
        post = line.match(/^(.+?)\s*[x×]\s*(\d+)$/i);
      let name = line,
        qty = "";
      if (pre) {
        name = pre[2];
        qty = pre[1] + "×";
        const unit = name.match(
          /^(lbs?|kg|quilos?|kilos?|oz|mg|g|gramas?|ml|l|liters?|litros?|pounds?|dozen|d[uú]zias?|dz|packs?|pacotes?|pcts?|bags?|sacos?|bottles?|garrafas?|cans?|latas?|box(?:es)?|caixas?|cxs?|bunch(?:es)?|ma[cç]os?|cartons?|bandejas?|potes?|vidros?|sach[eê]s?|fardos?|cabe[cç]as?|unidades?|unds?|un\.?|p[eé]s?|cachos?|barras?|rolos?|tubos?|frascos?|tabletes?|fatias?|pe[cç]as?)\s+(?:(?:of|de|da|do|das|dos)\s+)?(.+)$/i,
        );
        if (unit) {
          name = unit[2];
          qty = pre[1] + " " + unit[1];
        }
      } else if (post) {
        name = post[1];
        qty = post[2] + "×";
      } else if (
        /^(?:\d+(?:[.,]\d+)?)(?:kg|lbs?|oz|ml|mg|g|l|un)\s+/i.test(line)
      ) {
        qty = line.split(/\s/)[0];
        name = line
          .slice(qty.length)
          .trim()
          .replace(/^(?:of|de|da|do|das|dos)\s+/i, "");
      }
      if (/\bcans?$/i.test(qty)) name = "Canned " + name;
      else if (
        /\blatas?$/i.test(qty) &&
        !beverageCanRe.test(norm(name)) &&
        !/\b(lata|enlatad|conserva)\b/i.test(norm(name))
      )
        name = name + " em lata";
      name = name.replace(/^(?:a )?cans? (?:of )?/i, "Canned ");
      if (
        /^(?:uma )?latas? (?:de )?/i.test(name) &&
        !beverageCanRe.test(norm(name))
      )
        name = name.replace(/^(?:uma )?latas? (?:de )?/i, "") + " em lata";
      const info = identify(name);
      if (explicit && info.d < 0) info.d = 4;
      return { name, qty, ...info, explicit, done: false };
    });
}
const bag = `<svg class="bag" viewBox="0 0 160 154" aria-hidden="true"><ellipse cx="87" cy="143" rx="61" ry="6" fill="#dbe6cd"/><path d="M8 115Q52 120 27 83T53 32" fill="none" stroke="#40956a" stroke-width="2" stroke-dasharray="4 6"/><circle cx="9" cy="115" r="5" fill="#16805b"/><g transform="rotate(6 90 90)"><path d="M45 65L67 51H144L122 67" fill="#ab622f"/><g transform="rotate(-28 65 55)"><rect x="49" y="10" width="29" height="95" rx="15" fill="#efa441"/><path d="M51 26l13 8m-13 8 13 8m-13 8 13 8" stroke="#ffda89" stroke-width="6" stroke-linecap="round"/></g><path d="M100 73Q92 32 110 15Q120 31 111 49Q132 18 148 26Q147 51 106 75" fill="#408742"/><path d="M90 73Q74 12 98 4Q110 37 98 66M107 72Q129 39 153 45Q135 74 111 80" fill="#9cc64b"/><circle cx="89" cy="60" r="20" fill="#ff6446"/><path d="M85 44Q84 30 73 31Q74 43 85 44" fill="#315d26"/><path d="M41 64H124L118 140H51Z" fill="#f6c074"/><path d="M124 64L144 53L136 127L118 140" fill="#d99851"/><path d="M65 79Q65 114 84 114T104 79" fill="none" stroke="#915322" stroke-width="5" stroke-linecap="round"/></g></svg>`;
// Illustrative first-person view with perspective shelving and animated floor markers.
function scene(d) {
  let side = "";
  const colors =
    d === 3
      ? ["#91b74e", "#f2b24e", "#74ac78", "#eb8a61", "#acd272", "#428566"]
      : d === 2 || d === 7
        ? ["#a6cee2", "#faefdb", "#7b9edf", "#86c9b6", "#fdf6ed", "#b0cdeb"]
        : ["#ec955e", "#ffd98a", "#e1eabe", "#86c89c", "#ebc1a5", "#8ab5ba"];
  for (let row = 0; row < 3; row++) {
    const y = 34 + row * 60,
      far = 82 + row * 13;
    for (let i = 0; i < 12; i++) {
      let a = 1 - Math.pow(1 - i / 12, 2),
        b = 1 - Math.pow(1 - (i + 1) / 12, 2),
        w = (b - a) * 116,
        h = (40 + ((i * 3 + row) % 5) * 3) * (1 - a * 0.8),
        x = a * 116,
        z = y + (far - y) * a;
      side += `<g transform="translate(${x} ${z}) skewY(${(Math.atan2(far - y, 116) * 180) / Math.PI})"><rect width="${w * 0.89}" y="${-h}" height="${h}" rx="${w * 0.2}" fill="${colors[(i + row * 2) % 6]}"/><rect width="${w * 0.89}" y="${-h * 0.65}" height="${h * 0.32}" fill="white" opacity=".45"/></g>`;
    }
    side += `<path d="M0 ${y}L116 ${far}v3L0 ${y + 11}" fill="#f7f7e8"/><path d="M0 ${y + 11}L116 ${far + 3}v2L0 ${y + 16}" fill="#99b3a6"/>`;
  }
  return `<div class="world"><svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 360 204" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b9dacf"/><stop offset=".55" stop-color="#fffce9"/><stop offset="1" stop-color="#c4d9ce"/></linearGradient></defs><rect width="360" height="204" fill="url(#sky)"/><path d="M68 0L145 87M292 0L215 87" stroke="white" stroke-width="7" opacity=".8"/><path d="M0 0L116 58V118L0 184M360 0L244 58V118L360 184" fill="#60847d"/>${side}<g transform="translate(360 0) scale(-1 1)">${side}</g><path d="M180 112L85 204M180 112L275 204M26 164H334M79 134H281" opacity=".5" stroke="white" stroke-width="2"/><path d="M136 0V42M224 0V42" stroke="#59786a" stroke-width="2"/>${[0, 1, 2].map((i) => `<path class="arrow" style="animation-delay:${0.22 * (2 - i)}s" transform="translate(180 ${130 + i * 25}) scale(${0.52 + i * 0.25})" d="M-33 6L0 -8 33 6 33 16 0 3 -33 16Z" fill="var(--brand)"/>`).join("")}</svg><div class="sign">${icon(marks[d] || "shopping-cart")} ${title(d)}</div></div>`;
}
const main = $("main"),
  dialog = $("dialog"),
  header = $("header"),
  footerTag = $("footer span");
let trip = {
    shop: null,
    raw: "",
    items: [],
    order: [],
    stopsVersion: 2,
    page: "home",
    current: null,
  },
  timer;
try {
  trip = JSON.parse(localStorage.getItem("aislewise2")) || trip;
} catch {}
if (trip.shop != null && !stores[trip.shop]) {
  trip.shop = null;
  trip.page = "home";
}
let region = (() => {
  try {
    const saved = localStorage.getItem("aw-region");
    if (saved === "us" || saved === "br") return saved;
  } catch {}
  if (trip.shop != null && stores[trip.shop]) return stores[trip.shop][2];
  return (navigator.language || "").toLowerCase().startsWith("pt")
    ? "br"
    : "us";
})();
const activeRegion = () =>
  trip.page !== "home" && trip.shop != null && stores[trip.shop]
    ? stores[trip.shop][2]
    : region;
const isBR = () => activeRegion() === "br";
const deptName = (d) => (isBR() ? departmentsPt[d] : departments[d]);
const clusterHint = (d) =>
  isBR() ? clusters[d - base][5] : clusters[d - base][2];
function save() {
  try {
    localStorage.setItem("aislewise2", JSON.stringify(trip));
  } catch {}
}
const button = (act, label, cls = "primary") =>
    `<button data-act="${act}" class="${cls}" ${cls === "locate" ? `aria-label="${isBR() ? "Editar setor ou corredor" : "Edit section or aisle"}"` : ""}>${label}</button>`,
  count = (n, word) => {
    if (isBR()) {
      if (word === "item") return `${n} ${n === 1 ? "item" : "itens"}`;
      if (word === "stop") return `${n} ${n === 1 ? "parada" : "paradas"}`;
    }
    return `${n} ${word}${n === 1 ? "" : "s"}`;
  };
const brands = [
  "Publix",
  "<em>Sprouts</em>",
  "WHOLE<br>FOODS",
  "TRADER JOE’S",
  "Kroger",
  "ALDI",
  "<span>S</span> Safeway",
  "Pão de<br>Açúcar",
  "Carrefour",
  "ASSAÍ<small>ATACADISTA</small>",
  "Atacadão<i></i>",
  "<small>mercado</small>extra",
  "<em>Oba</em><small>Hortifruti</small>",
  "<span>BH</span>Supermercados",
];
function wordmark(i) {
  return `<span class="brand b${i}" style="--c:${stores[i][1]}">${brands[i]}</span>`;
}
// Departments use IDs below 100. Known numeric aisles are stops in their own right.
const stop = (x) => (x.aisle ? 100 + Number(x.aisle) : x.d);
const title = (d) =>
  d > 100 ? (isBR() ? "Corredor " : "Aisle ") + (d - 100) : deptName(d);
const pending = (d) =>
    trip.items.some((x) => stop(x) === d && !x.done && !x.skipped),
  remaining = () => trip.order.filter(pending),
  done = () => trip.items.filter((x) => x.done).length;
function route() {
  const numbers = [
    ...new Set(trip.items.map(stop).filter((n) => n > 100)),
  ].sort((a, b) => a - b);
  const center = [
    ...numbers,
    ...clusters.slice(0, 23).map((_, i) => base + i),
    4,
    5,
    12,
    6,
    14,
    13,
    8,
    base + 23,
    base + 24,
  ];
  // Brazilian atacarejos (Assaí, Atacadão): front hortifruti, bulk center aisles, then rear cold perimeter & bakery.
  if (trip.shop === 9 || trip.shop === 10) {
    return {
      order: [3, ...center, 0, 9, 11, 1, 10, 2, 7].filter((n) =>
        trip.items.some((x) => stop(x) === n),
      ),
    };
  }
  const fresh =
    trip.shop === 0
      ? [0, 9, 3, 11, 1, 10]
      : trip.shop === 4
        ? [0, 9, 11, 3, 1, 10]
        : trip.shop === 12
          ? [3, 0, 9, 1, 10, 11]
          : [3, 0, 9, 11, 1, 10];
  return {
    order: [...fresh, ...center, 2, 7].filter((n) =>
      trip.items.some((x) => stop(x) === n),
    ),
  };
}
const key = () =>
  "aw-aisles:" +
  trip.shop +
  ":" +
  (trip.address || "")
    .trim()
    .toLowerCase()
    .replace(/[,.]/g, "")
    .replace(/\s+/g, " ");
const product = (x) =>
  norm(x.name)
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^corn$/, "canned corn")
    .replace(/^milho$/, "milho em lata");
function loadAisles() {
  let db = {};
  try {
    db = JSON.parse(localStorage.getItem(key())) || {};
  } catch {}
  for (const x of trip.items) {
    let a = db[product(x)];
    x.aisle =
      x.explicit || (Number.isInteger(a) && a > 0 && a <= 999 ? a : null);
  }
}
function remember() {
  if (!trip.address) return;
  try {
    const db = new Map(
      Object.entries(JSON.parse(localStorage.getItem(key())) || {}),
    );
    for (const x of trip.items) if (x.aisle) db.set(product(x), x.aisle);
    localStorage.setItem(key(), JSON.stringify(Object.fromEntries(db)));
  } catch {}
}
function saveAisle(i, a, d) {
  const x = trip.items[i];
  for (const y of trip.items)
    if (product(y) === product(x)) {
      y.d = d;
      y.aisle = a;
      delete y.explicit;
    }
  if (trip.address) {
    try {
      let db = new Map(
        Object.entries(JSON.parse(localStorage.getItem(key())) || {}),
      );
      if (a) db.set(product(x), a);
      else db.delete(product(x));
      localStorage.setItem(key(), JSON.stringify(Object.fromEntries(db)));
    } catch {}
  }
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = stop(x);
  go(trip.page);
}
function addressForm() {
  const br = isBR();
  sheet(
    br ? "Sua loja" : "Your store",
    `<p>${br ? "Informe o endereço ou apelido da loja para lembrar os corredores aqui. Salvo só neste aparelho." : "Enter a store address or nickname to remember aisle numbers here. Saved on this device, not looked up online."}</p><form id="branch"><input maxlength="140" placeholder="${br ? "ex.: Pão de Açúcar da Paulista" : "e.g. Whole Foods on Main St"}" aria-label="${br ? "Endereço da loja" : "Store address"}" autocomplete="off" required>${button("saveBranch", br ? "Usar esta loja" : "Use this store")}</form>${trip.address ? button("clearBranch", br ? "Esquecer esta loja e os corredores" : "Forget this store and its aisles", "link center") : ""}`,
  );
  const input = $("#branch input");
  input.value = trip.address || "";
  input.focus();
  $("#branch").onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    setBranch(input.value.trim());
  };
}
function setBranch(name) {
  const before = trip.address;
  trip.address = name;
  try {
    if (name) localStorage.setItem("aw-last:" + trip.shop, name);
    else localStorage.removeItem("aw-last:" + trip.shop);
  } catch {}
  if (!before && name) {
    const unsaved = trip.items.map((x) => x.aisle);
    loadAisles();
    trip.items.forEach((x, i) => {
      if (unsaved[i] && !x.aisle) x.aisle = unsaved[i];
    });
  } else loadAisles();
  remember();
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = remaining()[0] ?? trip.order[0];
  go(trip.page);
}
function editStop(i) {
  const x = trip.items[i],
    br = isBR();
  sheet(
    br ? "Onde fica?" : "Where is it?",
    `<p>${x.emoji} ${esc(x.name)}</p><form id="location"><label>${br ? "Setor" : "Section"}<select>${departments.map((_, k) => `<option value="${k}" ${k === x.d ? "selected" : ""}>${deptName(k)}</option>`).join("")}</select></label><label>${br ? "Número do corredor · opcional" : "Aisle number · optional"}<input id="aisle" type="text" inputmode="numeric" pattern="[1-9][0-9]{0,2}" maxlength="3" placeholder="${br ? "ex.: 7" : "e.g. 7"}" value="${x.aisle || ""}"></label><p>${trip.address ? (br ? "Salvo para " : "Remembered for ") + esc(trip.address) + "." : br ? "Só para esta compra. Salve sua loja para lembrar corredores." : "For this trip only. Add a store to remember aisles."} ${br ? "Limpe o número para voltar ao setor." : "Clear the number to use the section instead."}</p>${button("confirm", br ? "Salvar local" : "Save location")}</form>`,
  );
  $("#location").onsubmit = (e) => {
    e.preventDefault();
    saveAisle(
      i,
      Number($("#aisle").value) || null,
      +$("#location select").value,
    );
  };
}
const emojis = [
  "🥖",
  "🥩",
  "🥛",
  "🥑",
  "🥫",
  "🥨",
  "🧃",
  "🧊",
  "🧼",
  "🥪",
  "🐟",
  "🍱",
  "🥜",
  "💊",
  "🍷",
];
emojis.push(...clusters.map((x) => x[1]));
function trail(active = false) {
  const br = isBR();
  return `<div class="trail">${trip.order
    .map((d, i) => {
      const group = trip.items.filter((x) => stop(x) === d),
        n = group.filter((x) => !x.done && !x.skipped).length;
      return button(
        (active ? "jump:" : "peek:") + d,
        `<span class="bubble tone${d % 5}">${emojis[d] || "🛒"}<b>${!n ? (group.some((x) => x.skipped) ? "–" : "✓") : i + 1}</b></span><span class="stopcopy"><strong>${title(d)}</strong><small>${active && d === trip.current ? (br ? "Agora aqui · " : "Here now · ") : ""}${n ? count(n, "item") + (active ? (br ? " faltando" : " left") : "") : group.some((x) => x.skipped) ? (br ? "Pulado" : "Skipped") : br ? "No carrinho" : "Picked"}</small></span><span class="fruit">${group
          .slice(0, 3)
          .map((x) => x.emoji)
          .join(
            "",
          )}${group.length > 3 ? " +" + (group.length - 3) : ""}</span>${icon("chevron-down")}`,
        "stoprow" + (active && trip.current === d ? " now" : ""),
      );
    })
    .join("")}<div class="end">${icon("shopping-cart")} ${br ? "Caixa" : "Checkout"}</div></div>`;
}
const storeLink = () =>
  button(
    "address",
    icon("map-pin") +
      `<span>${trip.address ? esc(trip.address) : isBR() ? "Salvar sua loja para lembrar corredores" : "Add your store to remember aisles"}</span>`,
    "address",
  );
function nearby(d) {
  const families = [
    [15, 16, 17, 18, 19, 20],
    [21, 22, 23, 24],
    [25, 26, 27],
    [28, 29, 30],
    [31, 32],
    [35, 36],
    [38, 39, 2],
  ];
  const related = families.find((g) => g.includes(d));
  const next = remaining().find((n) => n !== d && related?.includes(n));
  if (next == null) return "";
  return button(
    "peek:" + next,
    `<span>${emojis[next]}</span><span>${isBR() ? "Se passar por " : "If you spot "}${title(next).toLowerCase()}<strong>${trip.items
      .filter((x) => stop(x) === next && !x.done && !x.skipped)
      .slice(0, 3)
      .map((x) => esc(x.name))
      .join(" · ")}</strong></span>${icon("chevron-down")}`,
    "nearby",
  );
}
function briefing() {
  const br = isBR();
  return `<div class="eyebrow">${br ? "Passo 3 de 3" : "Step 3 of 3"} · ${count(trip.order.length, "stop")}</div><h1>${br ? "Tudo pronto?" : "Ready?"}</h1><p>${br ? "Agrupamos sua lista pelos setores mais comuns. Toque em uma parada para conferir." : "We grouped your list by common aisle signs. Tap a stop to see what’s there."}</p>${trail()}<div class="startbar">${button("start", (br ? "Começar compras " : "Start shopping ") + icon("arrow-right"))}</div>`;
}
const flags = {
  us: `<svg class="flag" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" rx="2" fill="#fff"/><path d="M0 0h18v1.7H0zm0 3.4h18v1.7H0zm0 3.4h18v1.7H0zm0 3.4h18V12H0z" fill="#b22234"/><rect width="8" height="6.8" fill="#3c3b6e"/></svg>`,
  br: `<svg class="flag" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" rx="2" fill="#009b3a"/><path d="M9 1.5 16.2 6 9 10.5 1.8 6Z" fill="#ffdf00"/><circle cx="9" cy="6" r="2.4" fill="#002776"/></svg>`,
};
function homeHtml() {
  const br = isBR();
  const visible = stores
    .map((s, i) => [s, i])
    .filter(([s]) => s[2] === activeRegion());
  const guide = br
    ? `<details class="guide"><summary>Como o Aislewise organiza sua lista</summary><p>O Aislewise é um organizador gratuito de lista de compras para Pão de Açúcar, Carrefour, Assaí, Atacadão, Mercado Extra, Oba Hortifruti e Supermercados BH. Cole uma lista das suas notas ou solte um arquivo de texto. Quantidades como “6x bananas” e “2 latas de milho” vão junto com cada item.</p><h2>E se eu não souber o número dos corredores?</h2><p>Procure pelas placas comuns do mercado. Macarrão e molho de tomate ficam juntos em Massas e molhos, enquanto arroz e feijão ficam em Arroz, feijão e grãos. As paradas são sugestões, não um mapa exato da sua loja.</p><h2>Posso marcar itens em qualquer ordem?</h2><p>Sim. Abra Lista completa para marcar o que encontrar antes e volte para a parada atual. Sua lista fica só neste navegador, sem conta ou download.</p></details>`
    : `<details class="guide"><summary>How Aislewise organizes your grocery list</summary><p>Aislewise is a free grocery list organizer for US supermarkets (Publix, Sprouts, Whole Foods Market, Trader Joe’s, Kroger, ALDI and Safeway) and Brazilian supermarkets (Pão de Açúcar, Carrefour, Assaí, Atacadão, Mercado Extra, Oba Hortifruti and Supermercados BH). Paste a list from your notes or drop in a text file. Quantities like “3x bananas” and “2 cans of corn” stay with each item.</p><h2>What if I don’t know the aisle numbers?</h2><p>Look for common aisle signs. Dry pasta and marinara go together under Pasta &amp; sauces, while canned corn and black beans go under Canned goods. The stops are suggestions, not an exact map of your store.</p><h2>Can I check off items in any order?</h2><p>Yes. Open Full list to check off anything you spot early, then return to your current stop. Your list stays in this browser. No account or download is needed.</p></details>`;
  return `<div class="intro"><div><div class="eyebrow">${br ? "Passo 1 de 3" : "Step 1 of 3"}</div><h1>${br ? "Escolha seu <br />mercado<span>.</span>" : "Choose your <br />store<span>.</span>"}</h1></div>${bag}</div><p>${br ? "Cole sua lista de compras. Agrupamos por corredor e setor." : "Paste your grocery list. We’ll group it by aisle and department."}</p><div class="regionbar" role="tablist" aria-label="${br ? "País" : "Country"}"><button data-act="region:us" role="tab" aria-selected="${!br}" class="${br ? "" : "on"}">${flags.us}United States</button><button data-act="region:br" role="tab" aria-selected="${br}" class="${br ? "on" : ""}">${flags.br}Brasil</button></div><div class="grid">${visible.map(([, i]) => `<button data-act="store:${i}" class="retailer">${wordmark(i)}</button>`).join("")}<div class="soon">${icon("store")}<strong>${br ? "Em breve" : "Coming soon"}</strong><small>${br ? "Mateus, Zaffari, Muffato" : "Target, Walmart, Costco"}</small></div></div>${guide}`;
}
function go(page) {
  clearTimeout(timer);
  dialog.close();
  trip.page = page;
  save();
  window.scrollTo(0, 0);
  paint();
  main.getAnimations().forEach((a) => a.cancel());
  main.animate(
    [
      { transform: "translateY(10px)", opacity: 0.25 },
      { transform: "none", opacity: 1 },
    ],
    {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 320,
      easing: "ease-out",
    },
  );
  main.focus({ preventScroll: true });
}
main.tabIndex = -1;
function paint() {
  const { page, shop, items, order, current } = trip,
    home = page === "home",
    active = page === "shop" || page === "finish",
    n = items.length,
    br = isBR();
  document.documentElement.lang = br ? "pt-BR" : "en";
  document.body.dataset.page = page;
  document.body.style.setProperty(
    "--brand",
    home ? "#106744" : stores[shop][1],
  );
  if (footerTag)
    footerTag.textContent = br
      ? "Nunca mais se perca no supermercado"
      : "Never get lost on a physical shopping experience again";
  header.innerHTML = `${home || active ? `<div class="identity">${icon("route")}Aislewise</div>` : button("back", icon("arrow-right") + (br ? " Voltar" : " Back"), "back")}${active ? button("list", icon("list-checks") + (br ? " Lista completa" : " Full list"), "pill") : home ? button("help", icon("circle-help") + (br ? " Como funciona" : " How it works"), "help") : wordmark(shop)}`;
  if (home) {
    main.innerHTML = homeHtml();
    return;
  }
  if (page === "paste") {
    main.innerHTML = `<div class="eyebrow">${br ? "Passo 2 de 3" : "Step 2 of 3"}</div><h1>${br ? "Cole sua lista<span>.</span>" : "Paste your list<span>.</span>"}</h1><p>${br ? "Cole ou solte sua lista aqui. Separe os itens por vírgula ou quebra de linha." : "Paste or drop a list here. Separate groceries with commas or new lines."}</p><textarea aria-label="${br ? "Lista de compras" : "Grocery list"}" placeholder="${br ? "6x bananas&#10;2 tomates&#10;1 kg de peito de frango&#10;Leite integral" : "3x bananas&#10;2 avocados&#10;1 lb chicken breast&#10;Milk"}" maxlength="12000"></textarea><div class="between">${button("sample", icon("clipboard-list") + (br ? " Usar lista de exemplo" : " Try a sample list"), "link")}<small id="total"></small></div>${button("calculate", (br ? "Montar minha rota " : "Plan my route ") + icon("arrow-right"))}`;
    let area = $("textarea");
    area.value = trip.raw;
    area.ondragover = (e) => {
      e.preventDefault();
      area.classList.add("dragging");
    };
    area.ondragleave = () => area.classList.remove("dragging");
    area.ondrop = async (e) => {
      e.preventDefault();
      area.classList.remove("dragging");
      const file = e.dataTransfer.files[0];
      let text = e.dataTransfer.getData("text/plain");
      if (file) {
        if (!/\.txt$/i.test(file.name) || file.size > 48000)
          return sheet(
            br ? "Envie uma lista em texto" : "Drop a text list",
            `<p>${br ? "Use um arquivo .txt de até 12.000 caracteres ou cole sua lista." : "Use a .txt file of up to 12,000 characters, or paste your groceries."}</p>`,
          );
        try {
          text = await file.text();
        } catch {
          return sheet(
            br ? "Não foi possível abrir a lista" : "Could not open list",
            `<p>${br ? "Cole o texto diretamente." : "Paste the text instead."}</p>`,
          );
        }
      }
      if (!area.isConnected || !text.trim()) return;
      const next = [area.value.trim(), text.trim()].filter(Boolean).join("\n");
      if (next.length > area.maxLength)
        return sheet(
          br ? "Lista muito longa" : "List too long",
          `<p>${br ? "Use até 12.000 caracteres." : "Use up to 12,000 characters."}</p>`,
        );
      area.value = next;
      area.oninput();
    };
    area.oninput = () => {
      trip.raw = area.value;
      save();
      let size = splitRaw(area.value).filter((x) => x.trim()).length;
      $("#total").textContent = count(size, "item");
      $(".primary").disabled = !size;
    };
    area.oninput();
    return;
  }
  if (page === "loading") {
    main.innerHTML = `<div class="loading" role="status"><div class="loader">${icon("route")}</div><h2>${br ? "Organizando suas paradas…" : "Organizing your stops…"}</h2><p>${br ? `Agrupando seus itens para ${stores[trip.shop][0]}.` : `Grouping your groceries for ${stores[trip.shop][0]}.`}</p></div>`;
    timer = setTimeout(() => {
      if (items.some((i) => i.d < 0)) return go("assign");
      trip.order = route().order;
      go("ready");
    }, 1250);
    return;
  }
  if (page === "assign") {
    main.innerHTML = `<h1>${br ? "Só um detalhe." : "One quick check."}</h1><p>${br ? "Em quais setores devemos colocar estes itens?" : "Which sections should we use for these items?"}</p>${items.map((i, j) => (i.d < 0 ? `<label>${esc((i.qty ? i.qty + " " : "") + i.name)}<select data-index="${j}">${departments.map((_, k) => `<option value="${k}" ${k === 4 ? "selected" : ""}>${deptName(k)}</option>`).join("")}</select></label>` : "")).join("")}${button("assign", (br ? "Ver minha rota " : "Show my route ") + icon("arrow-right"))}`;
    return;
  }
  if (page === "ready") {
    main.innerHTML = briefing();
    return;
  }
  if (page === "finish") {
    const left = n - done();
    main.innerHTML = `<div class="finish">${bag}<h1>${done() === n ? (br ? "Tudo no carrinho!" : "All picked!") : br ? "Caixa" : "Checkout"}</h1><p>${br ? `${done()} de ${n} itens no ${stores[shop][0]}. ${done() === n ? "Hora de ir para o caixa." : count(left, "item") + (left === 1 ? " pulado." : " pulados.") + " Você ainda pode marcar na Lista completa."}` : `${done()} of ${n} picked at ${stores[shop][0]}. ${done() === n ? "Time to head to checkout." : count(left, "item") + " skipped. You can still tick them in Full list."}`}</p>${button("new", (br ? "Nova compra " : "Shop again ") + icon("refresh-ccw"))}</div>`;
    return;
  }
  const next = remaining().find((d) => d !== current);
  main.innerHTML = `<div class="between progress"><strong>${stores[shop][0]}</strong><span>${br ? `${done()} de ${n} no carrinho` : `${done()} of ${n} picked`}</span></div><div class="track"><div style="width:${(done() / n) * 100}%"></div></div>${scene(current)}${clusters[current - base] ? `<div class="signhint">${icon("store")}<span>${br ? "Procure por " : "Look for "}<strong>${clusterHint(current)}</strong></span></div>` : ""}<div class="between sectionTitle"><h1>${title(current)}</h1><span class="eyebrow">${br ? `Parada ${order.indexOf(current) + 1} de ${order.length}` : `Stop ${order.indexOf(current) + 1} of ${order.length}`}</span></div><div class="items">${rows(current)}${nearby(current)}</div><div class="dock"><div class="between">${button("overview", icon("route") + (br ? " Todas as paradas" : " All stops"), "link")}${button("adjust", icon("pencil") + (br ? " Editar lista" : " Edit list"), "link")}</div>${button("next", (next == null ? (br ? "Ir para o caixa" : "Head to checkout") : (br ? "Próximo: " : "Next: ") + title(next)) + " " + icon("arrow-right"))}</div>`;
}
function rows(d, review = false) {
  const br = isBR();
  return trip.items
    .map((item, i) =>
      stop(item) === d
        ? `<div class="item ${item.done ? "checked" : ""}">${button((review ? "change:" : "tick:") + i, `${review ? "" : `<span class="box">${item.done ? icon("check") : item.skipped ? icon("x") : ""}</span>`}<span class="emoji">${item.emoji}</span><span class="name">${esc(item.name)}${item.skipped ? `<small> · ${br ? "Pulado" : "Skipped"}</small>` : ""}</span>${item.qty ? `<strong class="qty">${esc(item.qty)}</strong>` : ""}${review ? icon("pencil") : ""}`, "pick")}${review ? "" : button("change:" + i, icon("pencil"), "locate")}</div>`
        : "",
    )
    .join("");
}
function peek(id) {
  sheet(
    title(id),
    `<p>${isBR() ? "Marque o que encontrar sem perder seu lugar." : "Tick anything you find without losing your place."}</p>` +
      rows(id),
  );
  dialog.dataset.peek = String(id);
}
// Older browsers route backdrop events to the dialog itself, as with its padding.
if (!("closedBy" in dialog)) {
  let startedOutside = false;
  function onBackdrop(event) {
    if (event.target !== dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  }
  dialog.addEventListener("pointerdown", (event) => {
    startedOutside = onBackdrop(event);
  });
  dialog.addEventListener("click", (event) => {
    if (startedOutside && onBackdrop(event)) dialog.close();
    startedOutside = false;
  });
}
function sheet(title, html) {
  delete dialog.dataset.peek;
  dialog.innerHTML = `<div class="between"><h2 id="title">${title}</h2>${button("close", icon("x"), "close")}</div><article>${html}</article>`;
  if (!dialog.open) dialog.showModal();
  $(".close").setAttribute("aria-label", isBR() ? "Fechar" : "Close");
  $(".close").focus();
}
function full(review = false) {
  const br = isBR();
  sheet(
    review
      ? br
        ? "Revisar setores"
        : "Review sections"
      : br
        ? "Lista completa"
        : "Full list",
    `<p>${review ? (br ? "Toque em um item para mudar o setor." : "Tap an item to change its section.") : br ? "Achou algo antes da hora? Marque aqui sem perder seu lugar." : "Found something early? Tick it here without losing your place."}</p>` +
      [...new Set([...trip.order, ...trip.items.map(stop)])]
        .map((d) => `<h3>${title(d)}</h3>${rows(d, review)}`)
        .join(""),
  );
}
function tick(i) {
  let item = trip.items[i];
  item.done = !item.done;
  item.skipped = false;
  if (!trip.order.includes(stop(item))) trip.order.push(stop(item));
  if (trip.page === "finish" && !item.done) {
    trip.page = "shop";
    trip.current = stop(item);
  }
  save();
  const pos = dialog.open ? $("article").scrollTop : 0;
  paint();
  if (dialog.open) {
    if (dialog.dataset.peek) {
      const id = Number(dialog.dataset.peek);
      peek(id);
    } else full();
    $("article").scrollTop = pos;
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-act]");
  if (!b) return;
  const [action, id] = b.dataset.act.split(":"),
    i = Number(id),
    br = isBR();
  switch (action) {
    case "region":
      if (id === "us" || id === "br") {
        region = id;
        try {
          localStorage.setItem("aw-region", region);
        } catch {}
        paint();
      }
      break;
    case "store":
      if (trip.shop !== i) trip.items = [];
      trip.shop = i;
      region = stores[i][2];
      try {
        localStorage.setItem("aw-region", region);
      } catch {}
      trip.address = "";
      try {
        trip.address = localStorage.getItem("aw-last:" + i) || "";
      } catch {}
      go("paste");
      break;
    case "help":
      sheet(
        br ? "Como funciona" : "How it works",
        br
          ? "<p>Escolha o supermercado e cole sua lista completa. Use vírgulas ou quebras de linha, com quantidades como 6x bananas ou 1 kg de frango.</p><p>Confira a rota sugerida e faça as compras um setor de cada vez. Use Lista completa para marcar itens que encontrar antes.</p><p>Procure placas parecidas, não posições exatas. Toque no lápis para ajustar o setor ou salvar o número do corredor. Tudo fica salvo só neste navegador.</p>"
          : "<p>Choose a supermarket and paste your whole list. Use commas or new lines, with quantities like 3x bananas.</p><p>Check your suggested route, then shop one section at a time. Use Full list to tick anything you spot early.</p><p>Look for similar signs, not exact locations. Tap the pencil if an item belongs in a different group. Progress is stored in this browser.</p>",
      );
      break;
    case "back":
      go(trip.page === "paste" ? "home" : "paste");
      break;
    case "sample":
      if ($("textarea").value.trim())
        sheet(
          br ? "Substituir sua lista?" : "Replace your list?",
          button(
            "replace",
            br ? "Usar lista de exemplo" : "Use sample list",
          ),
        );
      else loadSample();
      break;
    case "replace":
      dialog.close();
      loadSample();
      break;
    case "calculate": {
      const old = trip.items.slice();
      trip.items = parse(trip.raw);
      if (!trip.items.length) return;
      trip.items.forEach((item) => {
        let j = old.findIndex(
          (x) =>
            x.name.toLowerCase() === item.name.toLowerCase() &&
            x.qty === item.qty,
        );
        if (j >= 0) {
          const prev = old.splice(j, 1)[0];
          item.done = prev.done;
          item.skipped = prev.skipped;
          if (prev.d >= 0) item.d = prev.d;
          if (!item.explicit && !prev.explicit && prev.aisle)
            item.temporary = prev.aisle;
        }
      });
      loadAisles();
      for (const x of trip.items) {
        if (x.temporary && !x.aisle) x.aisle = x.temporary;
        delete x.temporary;
      }
      if (trip.items.every((x) => x.done || x.skipped)) {
        trip.order = [...new Set(trip.items.map(stop))];
        return go("finish");
      }
      go("loading");
      break;
    }
    case "assign":
      document
        .querySelectorAll("select")
        .forEach((s) => (trip.items[s.dataset.index].d = +s.value));
      trip.order = route().order;
      go("ready");
      break;
    case "address":
      addressForm();
      break;
    case "clearBranch":
      try {
        localStorage.removeItem(key());
      } catch {}
      setBranch("");
      break;
    case "start":
      remember();
      trip.current = remaining()[0];
      go("shop");
      break;
    case "peek":
      if (trip.page === "shop") {
        peek(i);
        break;
      }
      sheet(
        title(i),
        (trip.page === "shop"
          ? `<p>${br ? "Achou algo aqui? Marque sem perder seu lugar." : "Found something here? Tick it without losing your place."}</p>`
          : `<p>${br ? "Toque em um item para mudar o setor." : "Tap an item to change its group."}</p>`) +
          rows(i, trip.page !== "shop"),
      );
      break;
    case "change":
      editStop(i);
      break;
    case "list":
      full();
      break;
    case "tick":
      tick(i);
      break;
    case "next":
      if (pending(trip.current)) {
        const missed = trip.items.filter(
          (x) => stop(x) === trip.current && !x.done && !x.skipped,
        );
        sheet(
          br ? "Ainda procurando?" : "Still looking?",
          `<p>${br ? `${missed.length === 1 ? "Falta" : "Faltam"} ${count(missed.length, "item")} em ${title(trip.current)}. Pule por enquanto e encontre depois na Lista completa.` : `You have ${count(missed.length, "item")} left in ${title(trip.current)}. Skip for now and find them later in Full list.`}</p>${button("skip", (br ? "Pular " : "Skip ") + count(missed.length, "item"))}${button("close", br ? "Continuar aqui" : "Keep shopping", "link center")}`,
        );
        break;
      }
      advance();
      break;
    case "skip":
      trip.items
        .filter((x) => stop(x) === trip.current && !x.done)
        .forEach((x) => (x.skipped = true));
      advance();
      break;
    case "adjust":
      go("paste");
      break;
    case "overview":
      sheet(br ? "Todas as paradas" : "All stops", storeLink() + trail(true));
      break;
    case "jump":
      trip.current = i;
      go("shop");
      break;
    case "new":
      trip = {
        stopsVersion: 2,
        page: "home",
        raw: "",
        items: [],
        order: [],
        shop: null,
        current: null,
      };
      go("home");
      break;
    case "close":
      dialog.close();
      break;
  }
});
function advance() {
  trip.current = remaining()[0];
  go(trip.current == null ? "finish" : "shop");
  if (
    trip.page === "shop" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    $(".world>svg")?.animate(
      [{ transform: "scale(1.24)" }, { transform: "scale(1)" }],
      { duration: 550, easing: "ease-out" },
    );
}
function loadSample() {
  trip.items = [];
  $("textarea").value = isBR() ? sampleBr : sampleUs;
  $("textarea").oninput();
  $("textarea").scrollTop = 0;
}
if (trip.stopsVersion !== 2) {
  const focused = trip.items.find((x) => stop(x) === trip.current);
  trip.items.forEach((x) => {
    let info = identify(x.name);
    if (info.d >= 0) Object.assign(x, info);
  });
  if (focused) trip.current = stop(focused);
  trip.stopsVersion = 2;
  loadAisles();
  trip.order = route().order;
  if (trip.page === "shop" && !trip.order.includes(trip.current))
    trip.current = remaining()[0] ?? trip.order[0];
  save();
}
paint();
