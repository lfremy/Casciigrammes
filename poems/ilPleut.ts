export interface Rain {
  verse: string;
  columnIndex: number;
}

export const poem: Rain[] = [
  {
    verse:
      "Il pleut des voix de femmes comme si elles étaient mortes même dans le souvenir",
    // index de la colonne ou démarre le vers de haut en bas.
    columnIndex: 10,
  },
  {
    verse:
      "C'est vous aussi qu'il pleut merveilleuses rencontres de ma vie ô gouttelettes",
    columnIndex: 20,
  },
  {
    verse:
      "Et ces nuages cabrés se prennent à hennir tout un univers de villes auriculaires",
    columnIndex: 30,
  },
  {
    verse:
      "Écoute s'il pleut tandis que le regret et le dédain pleurent une ancienne musique",
    columnIndex: 40,
  },
  {
    verse: "Écoute tomber les liens qui te retiennent en haut et en bas",
    columnIndex: 50,
  },
];

type Canvas = string[][];

function createCanvas(width: number, height: number): Canvas {
  return Array.from({ length: height }, () =>
    Array.from({ length: width }, () => " ")
  );
}

// le vers le plus long est 85

let poemCanvas = createCanvas(150, 85);


function fillCanvassWithVerse(
  rain: Rain,
  poemCanvas: Canvas,
  columnIndex: number 
): Canvas {
  for (let index = 0; index < rain.verse.length; index++) { 
    const drift = Math.floor(index / 3);

    // Décaler l'index tous les 3 caractères pour ne pas créer une ligne parfaitement droite 
    const column = columnIndex + drift
    poemCanvas[index][column] = rain.verse[index];
  }
  return poemCanvas;
}



poem.forEach((rain)=>{
    poemCanvas= fillCanvassWithVerse(rain, poemCanvas, rain.columnIndex)
})

function renderCanvas (canvas:Canvas):string {
   return canvas.map(line => line.join('')).join('\n')  
}
export const calligram = renderCanvas(poemCanvas)


