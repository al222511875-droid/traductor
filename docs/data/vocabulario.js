/* ==========================================================
   VOCABULARIO de CuervoLingüe
   Es la lista de palabras que la app conoce. Cada ficha tiene:
     es, en, fr  -> la palabra en español, inglés y francés
     emoji       -> el dibujo que se muestra (respaldo de la foto)
     tema        -> categoría (servirá para los niveles y actividades)
     imagen      -> (opcional) ruta de una foto, por ejemplo "img/gato.jpg"
   Para agregar una palabra, copia una línea y cambia sus datos.
   Cada línea debe terminar con coma.
   La app ignora acentos y mayúsculas al buscar, así que "papá" y
   "papa" se leen igual; no repitas palabras que se confundan.
   ========================================================== */
const vocabulario = [
  // ---------- NÚMEROS ----------
  { es: "cero", en: "zero", fr: "zéro", emoji: "0️⃣", tema: "numeros" },
  { es: "uno", en: "one", fr: "un", emoji: "1️⃣", tema: "numeros" },
  { es: "dos", en: "two", fr: "deux", emoji: "2️⃣", tema: "numeros" },
  { es: "tres", en: "three", fr: "trois", emoji: "3️⃣", tema: "numeros" },
  { es: "cuatro", en: "four", fr: "quatre", emoji: "4️⃣", tema: "numeros" },
  { es: "cinco", en: "five", fr: "cinq", emoji: "5️⃣", tema: "numeros" },
  { es: "seis", en: "six", fr: "six", emoji: "6️⃣", tema: "numeros" },
  { es: "siete", en: "seven", fr: "sept", emoji: "7️⃣", tema: "numeros" },
  { es: "ocho", en: "eight", fr: "huit", emoji: "8️⃣", tema: "numeros" },
  { es: "nueve", en: "nine", fr: "neuf", emoji: "9️⃣", tema: "numeros" },
  { es: "diez", en: "ten", fr: "dix", emoji: "🔟", tema: "numeros" },

  // ---------- COLORES ----------
  { es: "rojo", en: "red", fr: "rouge", emoji: "🔴", tema: "colores" },
  { es: "azul", en: "blue", fr: "bleu", emoji: "🔵", tema: "colores" },
  { es: "verde", en: "green", fr: "vert", emoji: "🟢", tema: "colores" },
  { es: "amarillo", en: "yellow", fr: "jaune", emoji: "🟡", tema: "colores" },
  { es: "naranja", en: "orange", fr: "orange", emoji: "🟠", tema: "colores" },
  { es: "morado", en: "purple", fr: "violet", emoji: "🟣", tema: "colores" },
  { es: "rosa", en: "pink", fr: "rose", emoji: "🎀", tema: "colores" },
  { es: "negro", en: "black", fr: "noir", emoji: "⚫", tema: "colores" },
  { es: "blanco", en: "white", fr: "blanc", emoji: "⚪", tema: "colores" },
  { es: "gris", en: "gray", fr: "gris", emoji: "🩶", tema: "colores" },
  { es: "marrón", en: "brown", fr: "marron", emoji: "🟤", tema: "colores" },

  // ---------- ANIMALES: domésticos ----------
  { es: "perro", en: "dog", fr: "chien", emoji: "🐶", tema: "animales" },
  { es: "gato", en: "cat", fr: "chat", emoji: "🐱", tema: "animales" },
  { es: "conejo", en: "rabbit", fr: "lapin", emoji: "🐰", tema: "animales" },
  { es: "pez", en: "fish", fr: "poisson", emoji: "🐟", tema: "animales" },
  { es: "pájaro", en: "bird", fr: "oiseau", emoji: "🐦", tema: "animales" },
  { es: "tortuga", en: "turtle", fr: "tortue", emoji: "🐢", tema: "animales" },

  // ---------- ANIMALES: de granja ----------
  { es: "vaca", en: "cow", fr: "vache", emoji: "🐄", tema: "animales" },
  { es: "caballo", en: "horse", fr: "cheval", emoji: "🐴", tema: "animales" },
  { es: "cerdo", en: "pig", fr: "cochon", emoji: "🐷", tema: "animales" },
  { es: "oveja", en: "sheep", fr: "mouton", emoji: "🐑", tema: "animales" },
  { es: "gallina", en: "hen", fr: "poule", emoji: "🐔", tema: "animales" },
  { es: "pato", en: "duck", fr: "canard", emoji: "🦆", tema: "animales" },
  { es: "cabra", en: "goat", fr: "chèvre", emoji: "🐐", tema: "animales" },

  // ---------- ANIMALES: salvajes ----------
  { es: "león", en: "lion", fr: "lion", emoji: "🦁", tema: "animales" },
  { es: "tigre", en: "tiger", fr: "tigre", emoji: "🐯", tema: "animales" },
  { es: "elefante", en: "elephant", fr: "éléphant", emoji: "🐘", tema: "animales" },
  { es: "mono", en: "monkey", fr: "singe", emoji: "🐒", tema: "animales" },
  { es: "oso", en: "bear", fr: "ours", emoji: "🐻", tema: "animales" },
  { es: "lobo", en: "wolf", fr: "loup", emoji: "🐺", tema: "animales" },
  { es: "jirafa", en: "giraffe", fr: "girafe", emoji: "🦒", tema: "animales" },
  { es: "cebra", en: "zebra", fr: "zèbre", emoji: "🦓", tema: "animales" },
  { es: "serpiente", en: "snake", fr: "serpent", emoji: "🐍", tema: "animales" },
  { es: "rana", en: "frog", fr: "grenouille", emoji: "🐸", tema: "animales" },

  // ---------- ANIMALES: marinos ----------
  { es: "delfín", en: "dolphin", fr: "dauphin", emoji: "🐬", tema: "animales" },
  { es: "ballena", en: "whale", fr: "baleine", emoji: "🐳", tema: "animales" },
  { es: "tiburón", en: "shark", fr: "requin", emoji: "🦈", tema: "animales" },
  { es: "pulpo", en: "octopus", fr: "pieuvre", emoji: "🐙", tema: "animales" },

  // ---------- ANIMALES: insectos ----------
  { es: "mariposa", en: "butterfly", fr: "papillon", emoji: "🦋", tema: "animales" },
  { es: "abeja", en: "bee", fr: "abeille", emoji: "🐝", tema: "animales" },
  { es: "araña", en: "spider", fr: "araignée", emoji: "🕷️", tema: "animales" },

  // ---------- FRUTAS ----------
  { es: "manzana", en: "apple", fr: "pomme", emoji: "🍎", tema: "frutas" },
  { es: "plátano", en: "banana", fr: "banane", emoji: "🍌", tema: "frutas" },
  { es: "uva", en: "grape", fr: "raisin", emoji: "🍇", tema: "frutas" },
  { es: "fresa", en: "strawberry", fr: "fraise", emoji: "🍓", tema: "frutas" },
  { es: "sandía", en: "watermelon", fr: "pastèque", emoji: "🍉", tema: "frutas" },
  { es: "piña", en: "pineapple", fr: "ananas", emoji: "🍍", tema: "frutas" },
  { es: "limón", en: "lemon", fr: "citron", emoji: "🍋", tema: "frutas" },
  { es: "pera", en: "pear", fr: "poire", emoji: "🍐", tema: "frutas" },
  { es: "durazno", en: "peach", fr: "pêche", emoji: "🍑", tema: "frutas" },
  { es: "cereza", en: "cherry", fr: "cerise", emoji: "🍒", tema: "frutas" },

  // ---------- VERDURAS ----------
  { es: "zanahoria", en: "carrot", fr: "carotte", emoji: "🥕", tema: "verduras" },
  { es: "tomate", en: "tomato", fr: "tomate", emoji: "🍅", tema: "verduras" },
  { es: "cebolla", en: "onion", fr: "oignon", emoji: "🧅", tema: "verduras" },
  { es: "maíz", en: "corn", fr: "maïs", emoji: "🌽", tema: "verduras" },
  { es: "lechuga", en: "lettuce", fr: "laitue", emoji: "🥬", tema: "verduras" },
  { es: "pepino", en: "cucumber", fr: "concombre", emoji: "🥒", tema: "verduras" },
  { es: "ajo", en: "garlic", fr: "ail", emoji: "🧄", tema: "verduras" },
  { es: "champiñón", en: "mushroom", fr: "champignon", emoji: "🍄", tema: "verduras" },

  // ---------- COMIDA Y BEBIDA ----------
  { es: "pan", en: "bread", fr: "pain", emoji: "🍞", tema: "comida" },
  { es: "leche", en: "milk", fr: "lait", emoji: "🥛", tema: "comida" },
  { es: "agua", en: "water", fr: "eau", emoji: "💧", tema: "comida" },
  { es: "jugo", en: "juice", fr: "jus", emoji: "🧃", tema: "comida" },
  { es: "café", en: "coffee", fr: "café", emoji: "☕", tema: "comida" },
  { es: "té", en: "tea", fr: "thé", emoji: "🍵", tema: "comida" },
  { es: "queso", en: "cheese", fr: "fromage", emoji: "🧀", tema: "comida" },
  { es: "huevo", en: "egg", fr: "œuf", emoji: "🥚", tema: "comida" },
  { es: "pollo", en: "chicken", fr: "poulet", emoji: "🍗", tema: "comida" },
  { es: "arroz", en: "rice", fr: "riz", emoji: "🍚", tema: "comida" },
  { es: "sopa", en: "soup", fr: "soupe", emoji: "🍲", tema: "comida" },
  { es: "galleta", en: "cookie", fr: "biscuit", emoji: "🍪", tema: "comida" },
  { es: "pastel", en: "cake", fr: "gâteau", emoji: "🍰", tema: "comida" },
  { es: "chocolate", en: "chocolate", fr: "chocolat", emoji: "🍫", tema: "comida" },
  { es: "sal", en: "salt", fr: "sel", emoji: "🧂", tema: "comida" },
  { es: "miel", en: "honey", fr: "miel", emoji: "🍯", tema: "comida" },

    // ---------- FAMILIA ----------
  { es: "mamá", en: "mom", fr: "maman", emoji: "👩", tema: "familia" },
  { es: "papá", en: "dad", fr: "papa", emoji: "👨", tema: "familia" },
  { es: "madre", en: "mother", fr: "mère", emoji: "👩", tema: "familia" },
  { es: "padre", en: "father", fr: "père", emoji: "👨", tema: "familia" },
  { es: "hermano", en: "brother", fr: "frère", emoji: "👦", tema: "familia" },
  { es: "hermana", en: "sister", fr: "sœur", emoji: "👧", tema: "familia" },
  { es: "abuelo", en: "grandfather", fr: "grand-père", emoji: "👴", tema: "familia" },
  { es: "abuela", en: "grandmother", fr: "grand-mère", emoji: "👵", tema: "familia" },
  { es: "abuelito", en: "grandpa", fr: "papi", emoji: "👴", tema: "familia" },
  { es: "abuelita", en: "grandma", fr: "mamie", emoji: "👵", tema: "familia" },
  { es: "hijo", en: "son", fr: "fils", emoji: "👦", tema: "familia" },
  { es: "hija", en: "daughter", fr: "fille", emoji: "👧", tema: "familia" },
  { es: "tío", en: "uncle", fr: "oncle", emoji: "👨", tema: "familia" },
  { es: "tía", en: "aunt", fr: "tante", emoji: "👩", tema: "familia" },
  { es: "primo", en: "cousin", fr: "cousin", emoji: "🧑", tema: "familia" },
  { es: "prima", en: "cousin", fr: "cousine", emoji: "🧑", tema: "familia" },
  { es: "esposo", en: "husband", fr: "mari", emoji: "🤵", tema: "familia" },
  { es: "esposa", en: "wife", fr: "femme", emoji: "👰", tema: "familia" },
  { es: "niño", en: "boy", fr: "garçon", emoji: "🧒", tema: "familia" },
  { es: "niña", en: "girl", fr: "fille", emoji: "👧", tema: "familia" },
  { es: "bebé", en: "baby", fr: "bébé", emoji: "👶", tema: "familia" },
  { es: "amigo", en: "friend", fr: "ami", emoji: "🤝", tema: "familia" },
  { es: "amiga", en: "friend", fr: "amie", emoji: "🤝", tema: "familia" },

  // ---------- CUERPO ----------
  { es: "cabeza", en: "head", fr: "tête", emoji: "🙂", tema: "cuerpo" },
  { es: "ojo", en: "eye", fr: "œil", emoji: "👁️", tema: "cuerpo" },
  { es: "oreja", en: "ear", fr: "oreille", emoji: "👂", tema: "cuerpo" },
  { es: "nariz", en: "nose", fr: "nez", emoji: "👃", tema: "cuerpo" },
  { es: "boca", en: "mouth", fr: "bouche", emoji: "👄", tema: "cuerpo" },
  { es: "mano", en: "hand", fr: "main", emoji: "✋", tema: "cuerpo" },
  { es: "pie", en: "foot", fr: "pied", emoji: "🦶", tema: "cuerpo" },
  { es: "brazo", en: "arm", fr: "bras", emoji: "💪", tema: "cuerpo" },
  { es: "pierna", en: "leg", fr: "jambe", emoji: "🦵", tema: "cuerpo" },
  { es: "diente", en: "tooth", fr: "dent", emoji: "🦷", tema: "cuerpo" },
  { es: "corazón", en: "heart", fr: "cœur", emoji: "❤️", tema: "cuerpo" },
  { es: "pelo", en: "hair", fr: "cheveux", emoji: "💇", tema: "cuerpo" },

  // ---------- ROPA ----------
  { es: "camisa", en: "shirt", fr: "chemise", emoji: "👕", tema: "ropa" },
  { es: "pantalón", en: "pants", fr: "pantalon", emoji: "👖", tema: "ropa" },
  { es: "zapato", en: "shoe", fr: "chaussure", emoji: "👟", tema: "ropa" },
  { es: "calcetín", en: "sock", fr: "chaussette", emoji: "🧦", tema: "ropa" },
  { es: "sombrero", en: "hat", fr: "chapeau", emoji: "👒", tema: "ropa" },
  { es: "vestido", en: "dress", fr: "robe", emoji: "👗", tema: "ropa" },
  { es: "abrigo", en: "coat", fr: "manteau", emoji: "🧥", tema: "ropa" },
  { es: "gorra", en: "cap", fr: "casquette", emoji: "🧢", tema: "ropa" },
  { es: "lentes", en: "glasses", fr: "lunettes", emoji: "👓", tema: "ropa" },

  // ---------- CASA ----------
  { es: "casa", en: "house", fr: "maison", emoji: "🏠", tema: "casa" },
  { es: "cama", en: "bed", fr: "lit", emoji: "🛏️", tema: "casa" },
  { es: "silla", en: "chair", fr: "chaise", emoji: "🪑", tema: "casa" },
  { es: "mesa", en: "table", fr: "table", emoji: "", tema: "casa" },
  { es: "puerta", en: "door", fr: "porte", emoji: "🚪", tema: "casa" },
  { es: "ventana", en: "window", fr: "fenêtre", emoji: "🪟", tema: "casa" },
  { es: "llave", en: "key", fr: "clé", emoji: "🔑", tema: "casa" },
  { es: "reloj", en: "clock", fr: "horloge", emoji: "🕐", tema: "casa" },
  { es: "lámpara", en: "lamp", fr: "lampe", emoji: "💡", tema: "casa" },
  { es: "espejo", en: "mirror", fr: "miroir", emoji: "🪞", tema: "casa" },
  { es: "cuchara", en: "spoon", fr: "cuillère", emoji: "🥄", tema: "casa" },
  { es: "tenedor", en: "fork", fr: "fourchette", emoji: "🍴", tema: "casa" },
  { es: "plato", en: "plate", fr: "assiette", emoji: "🍽️", tema: "casa" },
  { es: "vaso", en: "glass", fr: "verre", emoji: "🥤", tema: "casa" },
  { es: "taza", en: "cup", fr: "tasse", emoji: "☕", tema: "casa" },
  { es: "teléfono", en: "phone", fr: "téléphone", emoji: "📱", tema: "casa" },
  { es: "computadora", en: "computer", fr: "ordinateur", emoji: "💻", tema: "casa" },
  { es: "escoba", en: "broom", fr: "balai", emoji: "🧹", tema: "casa" },

  // ---------- ESCUELA ----------
  { es: "libro", en: "book", fr: "livre", emoji: "📖", tema: "escuela" },
  { es: "lápiz", en: "pencil", fr: "crayon", emoji: "✏️", tema: "escuela" },
  { es: "pluma", en: "pen", fr: "stylo", emoji: "🖊️", tema: "escuela" },
  { es: "cuaderno", en: "notebook", fr: "cahier", emoji: "📓", tema: "escuela" },
  { es: "regla", en: "ruler", fr: "règle", emoji: "📏", tema: "escuela" },
  { es: "tijeras", en: "scissors", fr: "ciseaux", emoji: "✂️", tema: "escuela" },
  { es: "papel", en: "paper", fr: "papier", emoji: "📄", tema: "escuela" },
  { es: "escuela", en: "school", fr: "école", emoji: "🏫", tema: "escuela" },
  { es: "maestro", en: "teacher", fr: "professeur", emoji: "🧑‍🏫", tema: "escuela" },

  // ---------- TRANSPORTE ----------
  { es: "carro", en: "car", fr: "voiture", emoji: "🚗", tema: "transporte" },
  { es: "autobús", en: "bus", fr: "bus", emoji: "🚌", tema: "transporte" },
  { es: "bicicleta", en: "bicycle", fr: "vélo", emoji: "🚲", tema: "transporte" },
  { es: "tren", en: "train", fr: "train", emoji: "🚆", tema: "transporte" },
  { es: "avión", en: "airplane", fr: "avion", emoji: "✈️", tema: "transporte" },
  { es: "barco", en: "boat", fr: "bateau", emoji: "🚢", tema: "transporte" },
  { es: "moto", en: "motorcycle", fr: "moto", emoji: "🏍️", tema: "transporte" },
  { es: "taxi", en: "taxi", fr: "taxi", emoji: "🚕", tema: "transporte" },

  // ---------- NATURALEZA Y CLIMA ----------
  { es: "sol", en: "sun", fr: "soleil", emoji: "☀️", tema: "naturaleza" },
  { es: "luna", en: "moon", fr: "lune", emoji: "🌙", tema: "naturaleza" },
  { es: "estrella", en: "star", fr: "étoile", emoji: "⭐", tema: "naturaleza" },
  { es: "nube", en: "cloud", fr: "nuage", emoji: "☁️", tema: "naturaleza" },
  { es: "lluvia", en: "rain", fr: "pluie", emoji: "🌧️", tema: "naturaleza" },
  { es: "nieve", en: "snow", fr: "neige", emoji: "❄️", tema: "naturaleza" },
  { es: "viento", en: "wind", fr: "vent", emoji: "💨", tema: "naturaleza" },
  { es: "árbol", en: "tree", fr: "arbre", emoji: "🌳", tema: "naturaleza" },
  { es: "flor", en: "flower", fr: "fleur", emoji: "🌸", tema: "naturaleza" },
  { es: "montaña", en: "mountain", fr: "montagne", emoji: "⛰️", tema: "naturaleza" },
  { es: "río", en: "river", fr: "rivière", emoji: "🏞️", tema: "naturaleza" },
  { es: "mar", en: "sea", fr: "mer", emoji: "🌊", tema: "naturaleza" },
  { es: "playa", en: "beach", fr: "plage", emoji: "🏖️", tema: "naturaleza" },
  { es: "fuego", en: "fire", fr: "feu", emoji: "🔥", tema: "naturaleza" },
  { es: "hoja", en: "leaf", fr: "feuille", emoji: "🍃", tema: "naturaleza" },

  // ---------- LUGARES ----------
  { es: "hospital", en: "hospital", fr: "hôpital", emoji: "🏥", tema: "lugares" },
  { es: "parque", en: "park", fr: "parc", emoji: "⛲", tema: "lugares" },
  { es: "iglesia", en: "church", fr: "église", emoji: "⛪", tema: "lugares" },
  { es: "tienda", en: "store", fr: "magasin", emoji: "🏪", tema: "lugares" },
  { es: "banco", en: "bank", fr: "banque", emoji: "🏦", tema: "lugares" },
  { es: "ciudad", en: "city", fr: "ville", emoji: "🏙️", tema: "lugares" },
  { es: "biblioteca", en: "library", fr: "bibliothèque", emoji: "📚", tema: "lugares" },

  // ---------- TIEMPO ----------
  { es: "día", en: "day", fr: "jour", emoji: "🌞", tema: "tiempo" },
  { es: "noche", en: "night", fr: "nuit", emoji: "🌃", tema: "tiempo" },
  { es: "hoy", en: "today", fr: "aujourd'hui", emoji: "📅", tema: "tiempo" },

  // ---------- SENSACIONES ----------
  { es: "feliz", en: "happy", fr: "heureux", emoji: "😊", tema: "sensaciones" },
  { es: "triste", en: "sad", fr: "triste", emoji: "😞", tema: "sensaciones" },
  { es: "enojado", en: "angry", fr: "fâché", emoji: "😠", tema: "sensaciones" },
  { es: "cansado", en: "tired", fr: "fatigué", emoji: "🥱", tema: "sensaciones" },
  { es: "frío", en: "cold", fr: "froid", emoji: "🥶", tema: "sensaciones" },
  { es: "caliente", en: "hot", fr: "chaud", emoji: "🥵", tema: "sensaciones" },

  // ---------- BÁSICAS ----------
  { es: "hola", en: "hello", fr: "bonjour", emoji: "👋", tema: "basicas" },
  { es: "gracias", en: "thanks", fr: "merci", emoji: "🙏", tema: "basicas" },
  { es: "sí", en: "yes", fr: "oui", emoji: "✅", tema: "basicas" },
  { es: "no", en: "no", fr: "non", emoji: "❌", tema: "basicas" },

  // ---------- OBJETOS Y OTROS ----------
  { es: "pelota", en: "ball", fr: "ballon", emoji: "⚽", tema: "objetos" },
  { es: "regalo", en: "gift", fr: "cadeau", emoji: "🎁", tema: "objetos" },
  { es: "dinero", en: "money", fr: "argent", emoji: "💰", tema: "objetos" },
  { es: "música", en: "music", fr: "musique", emoji: "🎵", tema: "objetos" },
  { es: "juguete", en: "toy", fr: "jouet", emoji: "🧸", tema: "objetos" },
  { es: "globo", en: "balloon", fr: "ballon", emoji: "🎈", tema: "objetos" },

  // ---------- VERBOS (acciones) ----------
  { es: "correr", en: "run", fr: "courir", emoji: "🏃", tema: "verbos" },
  { es: "comer", en: "eat", fr: "manger", emoji: "🍽️", tema: "verbos" },
  { es: "beber", en: "drink", fr: "boire", emoji: "🥤", tema: "verbos" },
  { es: "dormir", en: "sleep", fr: "dormir", emoji: "😴", tema: "verbos" },
  { es: "caminar", en: "walk", fr: "marcher", emoji: "🚶", tema: "verbos" },
  { es: "saltar", en: "jump", fr: "sauter", emoji: "🤸", tema: "verbos" },
  { es: "leer", en: "read", fr: "lire", emoji: "📖", tema: "verbos" },
  { es: "escribir", en: "write", fr: "écrire", emoji: "✍️", tema: "verbos" },
  { es: "cantar", en: "sing", fr: "chanter", emoji: "🎤", tema: "verbos" },
  { es: "bailar", en: "dance", fr: "danser", emoji: "💃", tema: "verbos" },
  { es: "nadar", en: "swim", fr: "nager", emoji: "🏊", tema: "verbos" },
  { es: "reír", en: "laugh", fr: "rire", emoji: "😂", tema: "verbos" },
  { es: "llorar", en: "cry", fr: "pleurer", emoji: "😢", tema: "verbos" },
  { es: "abrir", en: "open", fr: "ouvrir", emoji: "📂", tema: "verbos" },
  { es: "hablar", en: "speak", fr: "parler", emoji: "🗣️", tema: "verbos" },
  { es: "jugar", en: "play", fr: "jouer", emoji: "🎮", tema: "verbos" },
];