export type VocabEntry = {
  id: string;
  headword: string;
  meaning: string;
  type:
    | "verb"
    | "noun"
    | "adjective"
    | "adverb"
    | "connector"
    | "expression"
    | "preposition"
    | "grammar";
  section: string;
  usage: string;
  examples: {
    fr: string;
    en: string;
  }[];
  important: string;

  gender?: "masculine" | "feminine";
  plural?: string;

  forms?: {
    masculine: string;
    feminine: string;
    masculinePlural: string;
    femininePlural: string;
  };

  conjugation?: {
    je: string;
    tu: string;
    ilElleOn: string;
    nous: string;
    vous: string;
    ilsElles: string;
  };

  grammarNotes?: string[];
  confusion?: {
    word: string;
    meaning: string;
    note: string;
  }[];
  tags?: string[];
};

export const vocab: VocabEntry[] = [
  {
    "headword": "cependant",
    "meaning": "however",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use cependant to show contrast in a formal sentence.",
    "examples": [
      {
        "fr": "Je veux sortir. Cependant, il pleut.",
        "en": "I want to go out. However, it is raining."
      },
      {
        "fr": "Le projet est difficile. Cependant, il est utile.",
        "en": "The project is difficult. However, it is useful."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "1"
  },
  {
    "headword": "toutefois",
    "meaning": "nevertheless / however",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use toutefois like cependant, often in formal writing.",
    "examples": [
      {
        "fr": "Cette idée est intéressante. Toutefois, elle coûte cher.",
        "en": "This idea is interesting. Nevertheless, it is expensive."
      },
      {
        "fr": "Je suis d’accord. Toutefois, il faut réfléchir.",
        "en": "I agree. However, we must think."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "2"
  },
  {
    "headword": "en revanche",
    "meaning": "on the other hand",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use en revanche to contrast two facts.",
    "examples": [
      {
        "fr": "Le métro est rapide. En revanche, il est bondé.",
        "en": "The subway is fast. On the other hand, it is crowded."
      },
      {
        "fr": "Cette solution est simple. En revanche, elle n’est pas parfaite.",
        "en": "This solution is simple. On the other hand, it is not perfect."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "3"
  },
  {
    "headword": "par contre",
    "meaning": "on the other hand / but",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use par contre in spoken French to show contrast.",
    "examples": [
      {
        "fr": "Je suis libre demain. Par contre, je travaille ce soir.",
        "en": "I am free tomorrow. But I work tonight."
      },
      {
        "fr": "Le prix est bon. Par contre, la qualité est moyenne.",
        "en": "The price is good. But the quality is average."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "4"
  },
  {
    "headword": "donc",
    "meaning": "so / therefore",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use donc to show a result.",
    "examples": [
      {
        "fr": "Il pleut, donc je reste à la maison.",
        "en": "It is raining, so I am staying home."
      },
      {
        "fr": "Je travaille demain, donc je dois dormir tôt.",
        "en": "I work tomorrow, so I must sleep early."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "5"
  },
  {
    "headword": "ainsi",
    "meaning": "thus / in this way",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use ainsi for a formal result or method.",
    "examples": [
      {
        "fr": "Il faut pratiquer souvent. Ainsi, on progresse.",
        "en": "You must practice often. Thus, you improve."
      },
      {
        "fr": "Elle organise son temps. Ainsi, elle réussit mieux.",
        "en": "She organizes her time. In this way, she succeeds better."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "6"
  },
  {
    "headword": "alors",
    "meaning": "so / then",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use alors for result or sequence, more common in speech.",
    "examples": [
      {
        "fr": "Tu es prêt ? Alors, on y va.",
        "en": "Are you ready? Then, let’s go."
      },
      {
        "fr": "J’étais fatiguée, alors je suis rentrée.",
        "en": "I was tired, so I went home."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "7"
  },
  {
    "headword": "car",
    "meaning": "because / for",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use car to give a reason in a slightly formal way.",
    "examples": [
      {
        "fr": "Je reste ici car je suis malade.",
        "en": "I am staying here because I am sick."
      },
      {
        "fr": "Il faut économiser car la vie est chère.",
        "en": "We must save money because life is expensive."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "8"
  },
  {
    "headword": "parce que",
    "meaning": "because",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use parce que to answer why.",
    "examples": [
      {
        "fr": "Je prends le bus parce que je n’ai pas de voiture.",
        "en": "I take the bus because I do not have a car."
      },
      {
        "fr": "J’apprends le français parce que c’est important.",
        "en": "I am learning French because it is important."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "9"
  },
  {
    "headword": "puisque",
    "meaning": "since / because",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use puisque when the reason is already known or obvious.",
    "examples": [
      {
        "fr": "Puisque tu es là, aide-moi.",
        "en": "Since you are here, help me."
      },
      {
        "fr": "Puisqu’il pleut, on reste dedans.",
        "en": "Since it is raining, we are staying inside."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "10"
  },
  {
    "headword": "grâce à",
    "meaning": "thanks to",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use grâce à for a positive cause.",
    "examples": [
      {
        "fr": "Grâce à mon professeur, je comprends mieux.",
        "en": "Thanks to my teacher, I understand better."
      },
      {
        "fr": "Grâce à cette application, je révise chaque jour.",
        "en": "Thanks to this app, I review every day."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "11"
  },
  {
    "headword": "à cause de",
    "meaning": "because of",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use à cause de for a negative cause.",
    "examples": [
      {
        "fr": "Je suis en retard à cause du trafic.",
        "en": "I am late because of traffic."
      },
      {
        "fr": "À cause de la pluie, le match est annulé.",
        "en": "Because of the rain, the game is cancelled."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "12"
  },
  {
    "headword": "d’abord",
    "meaning": "first",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use d’abord to start an explanation or argument.",
    "examples": [
      {
        "fr": "D’abord, je vais présenter le problème.",
        "en": "First, I will present the problem."
      },
      {
        "fr": "D’abord, il faut comprendre la question.",
        "en": "First, we must understand the question."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "13"
  },
  {
    "headword": "ensuite",
    "meaning": "then / next",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use ensuite for the next step.",
    "examples": [
      {
        "fr": "D’abord je lis, ensuite j’écris.",
        "en": "First I read, then I write."
      },
      {
        "fr": "Ensuite, il faut donner un exemple.",
        "en": "Next, you must give an example."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "14"
  },
  {
    "headword": "enfin",
    "meaning": "finally",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use enfin for the last step.",
    "examples": [
      {
        "fr": "Enfin, je vais donner mon opinion.",
        "en": "Finally, I will give my opinion."
      },
      {
        "fr": "Enfin, il faut conclure clairement.",
        "en": "Finally, you must conclude clearly."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "15"
  },
  {
    "headword": "de plus",
    "meaning": "moreover / furthermore",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use de plus to add a strong point.",
    "examples": [
      {
        "fr": "Ce travail est utile. De plus, il est bien payé.",
        "en": "This job is useful. Moreover, it is well paid."
      },
      {
        "fr": "La ville est belle. De plus, elle est sécuritaire.",
        "en": "The city is beautiful. Furthermore, it is safe."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "16"
  },
  {
    "headword": "en plus",
    "meaning": "also / on top of that",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use en plus in spoken French to add information.",
    "examples": [
      {
        "fr": "Il fait froid. En plus, il neige.",
        "en": "It is cold. On top of that, it is snowing."
      },
      {
        "fr": "Elle travaille et, en plus, elle étudie.",
        "en": "She works and, on top of that, she studies."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "17"
  },
  {
    "headword": "par exemple",
    "meaning": "for example",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use par exemple to introduce an example.",
    "examples": [
      {
        "fr": "Il y a plusieurs solutions, par exemple le covoiturage.",
        "en": "There are several solutions, for example carpooling."
      },
      {
        "fr": "J’aime les fruits, par exemple les pommes.",
        "en": "I like fruits, for example apples."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "18"
  },
  {
    "headword": "notamment",
    "meaning": "especially / notably",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use notamment to give an important example.",
    "examples": [
      {
        "fr": "Plusieurs villes sont chères, notamment Toronto.",
        "en": "Several cities are expensive, especially Toronto."
      },
      {
        "fr": "Il faut améliorer les services, notamment le transport.",
        "en": "Services must be improved, especially transportation."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "19"
  },
  {
    "headword": "en effet",
    "meaning": "indeed / actually",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use en effet to confirm or explain a previous idea.",
    "examples": [
      {
        "fr": "Le problème est sérieux. En effet, beaucoup de gens sont touchés.",
        "en": "The problem is serious. Indeed, many people are affected."
      },
      {
        "fr": "Il a raison. En effet, les chiffres le montrent.",
        "en": "He is right. Indeed, the numbers show it."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "20"
  },
  {
    "headword": "c’est-à-dire",
    "meaning": "that is to say / meaning",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use c’est-à-dire to explain something more clearly.",
    "examples": [
      {
        "fr": "Je suis végétarienne, c’est-à-dire que je ne mange pas de viande.",
        "en": "I am vegetarian, meaning I do not eat meat."
      },
      {
        "fr": "Il faut être ponctuel, c’est-à-dire arriver à l’heure.",
        "en": "You must be punctual, that is, arrive on time."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "21"
  },
  {
    "headword": "en général",
    "meaning": "in general",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use en général to speak broadly.",
    "examples": [
      {
        "fr": "En général, les gens préfèrent les services rapides.",
        "en": "In general, people prefer fast services."
      },
      {
        "fr": "En général, je révise le soir.",
        "en": "In general, I review in the evening."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "22"
  },
  {
    "headword": "à mon avis",
    "meaning": "in my opinion",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use à mon avis to give your opinion.",
    "examples": [
      {
        "fr": "À mon avis, cette solution est réaliste.",
        "en": "In my opinion, this solution is realistic."
      },
      {
        "fr": "À mon avis, il faut plus de transport public.",
        "en": "In my opinion, we need more public transportation."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "23"
  },
  {
    "headword": "selon moi",
    "meaning": "according to me / in my view",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use selon moi as another way to give opinion.",
    "examples": [
      {
        "fr": "Selon moi, l’éducation est essentielle.",
        "en": "In my view, education is essential."
      },
      {
        "fr": "Selon moi, il faut agir maintenant.",
        "en": "In my view, we must act now."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "24"
  },
  {
    "headword": "pour conclure",
    "meaning": "to conclude",
    "type": "connector",
    "section": "Exam Connectors",
    "usage": "Use pour conclure to finish writing or speaking.",
    "examples": [
      {
        "fr": "Pour conclure, je pense que cette idée est positive.",
        "en": "To conclude, I think this idea is positive."
      },
      {
        "fr": "Pour conclure, il faut trouver un équilibre.",
        "en": "To conclude, we must find a balance."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "25"
  },
  {
    "headword": "penser",
    "meaning": "to think",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use penser to give an opinion. Use penser que + sentence.",
    "examples": [
      {
        "fr": "Je pense que c’est important.",
        "en": "I think that it is important."
      },
      {
        "fr": "Nous pensons qu’il faut agir.",
        "en": "We think that we must act."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je pense",
      "tu": "tu penses",
      "ilElleOn": "il/elle/on pense",
      "nous": "nous pensons",
      "vous": "vous pensez",
      "ilsElles": "ils/elles pensent"
    },
    "id": "26"
  },
  {
    "headword": "croire",
    "meaning": "to believe",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use croire when you believe something is true.",
    "examples": [
      {
        "fr": "Je crois que c’est possible.",
        "en": "I believe that it is possible."
      },
      {
        "fr": "Ils croient que la situation va changer.",
        "en": "They believe that the situation will change."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je crois",
      "tu": "tu crois",
      "ilElleOn": "il/elle/on croit",
      "nous": "nous croyons",
      "vous": "vous croyez",
      "ilsElles": "ils/elles croient"
    },
    "id": "27"
  },
  {
    "headword": "trouver",
    "meaning": "to find / to think",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use trouver to say you find something good, difficult, useful, etc.",
    "examples": [
      {
        "fr": "Je trouve cette idée intéressante.",
        "en": "I find this idea interesting."
      },
      {
        "fr": "Nous trouvons le problème sérieux.",
        "en": "We find the problem serious."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je trouve",
      "tu": "tu trouves",
      "ilElleOn": "il/elle/on trouve",
      "nous": "nous trouvons",
      "vous": "vous trouvez",
      "ilsElles": "ils/elles trouvent"
    },
    "id": "28"
  },
  {
    "headword": "préférer",
    "meaning": "to prefer",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use préférer to compare choices.",
    "examples": [
      {
        "fr": "Je préfère cette solution.",
        "en": "I prefer this solution."
      },
      {
        "fr": "Ils préfèrent travailler à distance.",
        "en": "They prefer working remotely."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je préfère",
      "tu": "tu préfères",
      "ilElleOn": "il/elle/on préfère",
      "nous": "nous préférons",
      "vous": "vous préférez",
      "ilsElles": "ils/elles préfèrent"
    },
    "id": "29"
  },
  {
    "headword": "proposer",
    "meaning": "to propose / suggest",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use proposer to introduce a solution in TEF/TCF writing.",
    "examples": [
      {
        "fr": "Je propose une solution simple.",
        "en": "I suggest a simple solution."
      },
      {
        "fr": "Nous proposons de réduire les coûts.",
        "en": "We suggest reducing the costs."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je propose",
      "tu": "tu proposes",
      "ilElleOn": "il/elle/on propose",
      "nous": "nous proposons",
      "vous": "vous proposez",
      "ilsElles": "ils/elles proposent"
    },
    "id": "30"
  },
  {
    "headword": "expliquer",
    "meaning": "to explain",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use expliquer to give reasons or clarify an idea.",
    "examples": [
      {
        "fr": "J’explique mon opinion.",
        "en": "I explain my opinion."
      },
      {
        "fr": "Elle explique pourquoi c’est important.",
        "en": "She explains why it is important."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’explique",
      "tu": "tu expliques",
      "ilElleOn": "il/elle/on explique",
      "nous": "nous expliquons",
      "vous": "vous expliquez",
      "ilsElles": "ils/elles expliquent"
    },
    "id": "31"
  },
  {
    "headword": "comparer",
    "meaning": "to compare",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use comparer when you show differences between two options.",
    "examples": [
      {
        "fr": "Je compare les avantages et les inconvénients.",
        "en": "I compare advantages and disadvantages."
      },
      {
        "fr": "Nous comparons les deux solutions.",
        "en": "We compare the two solutions."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je compare",
      "tu": "tu compares",
      "ilElleOn": "il/elle/on compare",
      "nous": "nous comparons",
      "vous": "vous comparez",
      "ilsElles": "ils/elles comparent"
    },
    "id": "32"
  },
  {
    "headword": "résoudre",
    "meaning": "to solve",
    "type": "verb",
    "section": "Opinion and Argument",
    "usage": "Use résoudre for problems and solutions.",
    "examples": [
      {
        "fr": "Je veux résoudre ce problème.",
        "en": "I want to solve this problem."
      },
      {
        "fr": "Nous résolvons le conflit.",
        "en": "We solve the conflict."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je résous",
      "tu": "tu résous",
      "ilElleOn": "il/elle/on résout",
      "nous": "nous résolvons",
      "vous": "vous résolvez",
      "ilsElles": "ils/elles résolvent"
    },
    "id": "33"
  },
  {
    "headword": "l’opinion",
    "meaning": "opinion",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "feminine",
    "plural": "les opinions",
    "usage": "This is a feminine noun. Learn it with its article: l’opinion.",
    "examples": [
      {
        "fr": "Mon opinion est différente.",
        "en": "My opinion is different."
      },
      {
        "fr": "Il faut justifier son opinion.",
        "en": "You must justify your opinion."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "34"
  },
  {
    "headword": "l’avantage",
    "meaning": "advantage",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les avantages",
    "usage": "This is a masculine noun. Learn it with its article: l’avantage.",
    "examples": [
      {
        "fr": "Cet avantage est important.",
        "en": "This advantage is important."
      },
      {
        "fr": "Il y a plusieurs avantages.",
        "en": "There are several advantages."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "35"
  },
  {
    "headword": "l’inconvénient",
    "meaning": "disadvantage",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les inconvénients",
    "usage": "This is a masculine noun. Learn it with its article: l’inconvénient.",
    "examples": [
      {
        "fr": "Le principal inconvénient est le prix.",
        "en": "The main disadvantage is the price."
      },
      {
        "fr": "Il faut connaître les inconvénients.",
        "en": "You must know the disadvantages."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "36"
  },
  {
    "headword": "la solution",
    "meaning": "solution",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "feminine",
    "plural": "les solutions",
    "usage": "This is a feminine noun. Learn it with its article: la solution.",
    "examples": [
      {
        "fr": "Cette solution est réaliste.",
        "en": "This solution is realistic."
      },
      {
        "fr": "Nous cherchons une solution.",
        "en": "We are looking for a solution."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "37"
  },
  {
    "headword": "le problème",
    "meaning": "problem",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les problèmes",
    "usage": "This is a masculine noun. Learn it with its article: le problème.",
    "examples": [
      {
        "fr": "Le problème est complexe.",
        "en": "The problem is complex."
      },
      {
        "fr": "Il faut expliquer le problème.",
        "en": "We must explain the problem."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "38"
  },
  {
    "headword": "la raison",
    "meaning": "reason",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "feminine",
    "plural": "les raisons",
    "usage": "This is a feminine noun. Learn it with its article: la raison.",
    "examples": [
      {
        "fr": "La raison est simple.",
        "en": "The reason is simple."
      },
      {
        "fr": "Il y a plusieurs raisons.",
        "en": "There are several reasons."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "39"
  },
  {
    "headword": "le choix",
    "meaning": "choice",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les choix",
    "usage": "This is a masculine noun. Learn it with its article: le choix.",
    "examples": [
      {
        "fr": "Ce choix est difficile.",
        "en": "This choice is difficult."
      },
      {
        "fr": "Les jeunes ont plusieurs choix.",
        "en": "Young people have several choices."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "40"
  },
  {
    "headword": "la conséquence",
    "meaning": "consequence",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "feminine",
    "plural": "les conséquences",
    "usage": "This is a feminine noun. Learn it with its article: la conséquence.",
    "examples": [
      {
        "fr": "Cette décision a une conséquence.",
        "en": "This decision has a consequence."
      },
      {
        "fr": "Il faut penser aux conséquences.",
        "en": "We must think about the consequences."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "41"
  },
  {
    "headword": "le but",
    "meaning": "goal / purpose",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les buts",
    "usage": "This is a masculine noun. Learn it with its article: le but.",
    "examples": [
      {
        "fr": "Le but est de réussir.",
        "en": "The goal is to succeed."
      },
      {
        "fr": "Quel est le but de ce projet ?",
        "en": "What is the goal of this project?"
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "42"
  },
  {
    "headword": "le point de vue",
    "meaning": "point of view",
    "type": "noun",
    "section": "Opinion and Argument",
    "gender": "masculine",
    "plural": "les points de vue",
    "usage": "This is a masculine noun. Learn it with its article: le point de vue.",
    "examples": [
      {
        "fr": "Mon point de vue est clair.",
        "en": "My point of view is clear."
      },
      {
        "fr": "Il respecte les points de vue différents.",
        "en": "He respects different points of view."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "43"
  },
  {
    "headword": "important / importante",
    "meaning": "important",
    "type": "adjective",
    "section": "Opinion and Argument",
    "forms": {
      "masculine": "important",
      "feminine": "importante",
      "masculinePlural": "importants",
      "femininePlural": "importantes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C’est un sujet important.",
        "en": "It is an important topic."
      },
      {
        "fr": "La question est importante.",
        "en": "The question is important."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "44"
  },
  {
    "headword": "nécessaire",
    "meaning": "necessary",
    "type": "adjective",
    "section": "Opinion and Argument",
    "forms": {
      "masculine": "nécessaire",
      "feminine": "nécessaire",
      "masculinePlural": "nécessaires",
      "femininePlural": "nécessaires"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "Il est nécessaire de pratiquer.",
        "en": "It is necessary to practice."
      },
      {
        "fr": "Ces changements sont nécessaires.",
        "en": "These changes are necessary."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "45"
  },
  {
    "headword": "possible",
    "meaning": "possible",
    "type": "adjective",
    "section": "Opinion and Argument",
    "forms": {
      "masculine": "possible",
      "feminine": "possible",
      "masculinePlural": "possibles",
      "femininePlural": "possibles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C’est possible avec de l’effort.",
        "en": "It is possible with effort."
      },
      {
        "fr": "Plusieurs solutions sont possibles.",
        "en": "Several solutions are possible."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "46"
  },
  {
    "headword": "utile",
    "meaning": "useful",
    "type": "adjective",
    "section": "Opinion and Argument",
    "forms": {
      "masculine": "utile",
      "feminine": "utile",
      "masculinePlural": "utiles",
      "femininePlural": "utiles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "Cette application est utile.",
        "en": "This app is useful."
      },
      {
        "fr": "Ces exemples sont utiles.",
        "en": "These examples are useful."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "47"
  },
  {
    "headword": "réaliste",
    "meaning": "realistic",
    "type": "adjective",
    "section": "Opinion and Argument",
    "forms": {
      "masculine": "réaliste",
      "feminine": "réaliste",
      "masculinePlural": "réalistes",
      "femininePlural": "réalistes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C’est un plan réaliste.",
        "en": "It is a realistic plan."
      },
      {
        "fr": "Les objectifs sont réalistes.",
        "en": "The goals are realistic."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "48"
  },
  {
    "headword": "il faut",
    "meaning": "it is necessary / one must",
    "type": "expression",
    "section": "Opinion and Argument",
    "usage": "Use il faut + infinitive to say what must be done.",
    "examples": [
      {
        "fr": "Il faut étudier chaque jour.",
        "en": "One must study every day."
      },
      {
        "fr": "Il faut trouver une solution.",
        "en": "We must find a solution."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "49"
  },
  {
    "headword": "il est important de",
    "meaning": "it is important to",
    "type": "expression",
    "section": "Opinion and Argument",
    "usage": "Use this expression before an infinitive.",
    "examples": [
      {
        "fr": "Il est important de parler clairement.",
        "en": "It is important to speak clearly."
      },
      {
        "fr": "Il est important de donner des exemples.",
        "en": "It is important to give examples."
      }
    ],
    "important": "This is useful for TCF/TEF speaking and writing because it connects ideas clearly.",
    "id": "50"
  },
  {
    "headword": "apprendre",
    "meaning": "to learn",
    "type": "verb",
    "section": "Education",
    "usage": "Use apprendre for learning a language, skill, or lesson.",
    "examples": [
      {
        "fr": "J’apprends le français.",
        "en": "I am learning French."
      },
      {
        "fr": "Nous apprenons de nouveaux mots.",
        "en": "We learn new words."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’apprends",
      "tu": "tu apprends",
      "ilElleOn": "il/elle/on apprend",
      "nous": "nous apprenons",
      "vous": "vous apprenez",
      "ilsElles": "ils/elles apprennent"
    },
    "id": "51"
  },
  {
    "headword": "étudier",
    "meaning": "to study",
    "type": "verb",
    "section": "Education",
    "usage": "Use étudier when you study a subject.",
    "examples": [
      {
        "fr": "J’étudie pour l’examen.",
        "en": "I study for the exam."
      },
      {
        "fr": "Elle étudie à l’université.",
        "en": "She studies at university."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’étudie",
      "tu": "tu étudies",
      "ilElleOn": "il/elle/on étudie",
      "nous": "nous étudions",
      "vous": "vous étudiez",
      "ilsElles": "ils/elles étudient"
    },
    "id": "52"
  },
  {
    "headword": "comprendre",
    "meaning": "to understand",
    "type": "verb",
    "section": "Education",
    "usage": "Use comprendre when something makes sense.",
    "examples": [
      {
        "fr": "Je comprends la question.",
        "en": "I understand the question."
      },
      {
        "fr": "Nous comprenons mieux avec des exemples.",
        "en": "We understand better with examples."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je comprends",
      "tu": "tu comprends",
      "ilElleOn": "il/elle/on comprend",
      "nous": "nous comprenons",
      "vous": "vous comprenez",
      "ilsElles": "ils/elles comprennent"
    },
    "id": "53"
  },
  {
    "headword": "lire",
    "meaning": "to read",
    "type": "verb",
    "section": "Education",
    "usage": "Use lire for books, articles, instructions, and questions.",
    "examples": [
      {
        "fr": "Je lis un texte.",
        "en": "I read a text."
      },
      {
        "fr": "Vous lisez la consigne.",
        "en": "You read the instruction."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je lis",
      "tu": "tu lis",
      "ilElleOn": "il/elle/on lit",
      "nous": "nous lisons",
      "vous": "vous lisez",
      "ilsElles": "ils/elles lisent"
    },
    "id": "54"
  },
  {
    "headword": "écrire",
    "meaning": "to write",
    "type": "verb",
    "section": "Education",
    "usage": "Use écrire for written answers, emails, and texts.",
    "examples": [
      {
        "fr": "J’écris une réponse.",
        "en": "I write an answer."
      },
      {
        "fr": "Nous écrivons un paragraphe.",
        "en": "We write a paragraph."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’écris",
      "tu": "tu écris",
      "ilElleOn": "il/elle/on écrit",
      "nous": "nous écrivons",
      "vous": "vous écrivez",
      "ilsElles": "ils/elles écrivent"
    },
    "id": "55"
  },
  {
    "headword": "répondre",
    "meaning": "to answer",
    "type": "verb",
    "section": "Education",
    "usage": "Use répondre à + question/person.",
    "examples": [
      {
        "fr": "Je réponds à la question.",
        "en": "I answer the question."
      },
      {
        "fr": "Elle répond au professeur.",
        "en": "She answers the teacher."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je réponds",
      "tu": "tu réponds",
      "ilElleOn": "il/elle/on répond",
      "nous": "nous répondons",
      "vous": "vous répondez",
      "ilsElles": "ils/elles répondent"
    },
    "id": "56"
  },
  {
    "headword": "réussir",
    "meaning": "to succeed / pass",
    "type": "verb",
    "section": "Education",
    "usage": "Use réussir for passing an exam or succeeding.",
    "examples": [
      {
        "fr": "Je réussis mon examen.",
        "en": "I pass my exam."
      },
      {
        "fr": "Ils réussissent grâce à la pratique.",
        "en": "They succeed thanks to practice."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je réussis",
      "tu": "tu réussis",
      "ilElleOn": "il/elle/on réussit",
      "nous": "nous réussissons",
      "vous": "vous réussissez",
      "ilsElles": "ils/elles réussissent"
    },
    "id": "57"
  },
  {
    "headword": "échouer",
    "meaning": "to fail",
    "type": "verb",
    "section": "Education",
    "usage": "Use échouer for failing an exam or attempt.",
    "examples": [
      {
        "fr": "J’échoue quand je ne révise pas.",
        "en": "I fail when I do not review."
      },
      {
        "fr": "Il a peur d’échouer.",
        "en": "He is afraid to fail."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’échoue",
      "tu": "tu échoues",
      "ilElleOn": "il/elle/on échoue",
      "nous": "nous échouons",
      "vous": "vous échouez",
      "ilsElles": "ils/elles échouent"
    },
    "id": "58"
  },
  {
    "headword": "l’école",
    "meaning": "school",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les écoles",
    "usage": "This is a feminine noun. Learn it with its article: l’école.",
    "examples": [
      {
        "fr": "J'utilise l’école.",
        "en": "I use school."
      },
      {
        "fr": "L’école est important.",
        "en": "School is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "59"
  },
  {
    "headword": "le cours",
    "meaning": "class / course",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les cours",
    "usage": "This is a masculine noun. Learn it with its article: le cours.",
    "examples": [
      {
        "fr": "J'utilise un cours.",
        "en": "I use class / course."
      },
      {
        "fr": "Le cours est important.",
        "en": "Class / course is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "60"
  },
  {
    "headword": "la classe",
    "meaning": "classroom / class",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les classes",
    "usage": "This is a feminine noun. Learn it with its article: la classe.",
    "examples": [
      {
        "fr": "J'utilise une classe.",
        "en": "I use classroom / class."
      },
      {
        "fr": "La classe est important.",
        "en": "Classroom / class is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "61"
  },
  {
    "headword": "le professeur",
    "meaning": "teacher",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les professeurs",
    "usage": "This is a masculine noun. Learn it with its article: le professeur.",
    "examples": [
      {
        "fr": "J'utilise un professeur.",
        "en": "I use teacher."
      },
      {
        "fr": "Le professeur est important.",
        "en": "Teacher is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "62"
  },
  {
    "headword": "l’étudiant / l’étudiante",
    "meaning": "student",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les étudiants / les étudiantes",
    "usage": "This is a masculine noun. Learn it with its article: l’étudiant / l’étudiante.",
    "examples": [
      {
        "fr": "J'utilise l’étudiant / l’étudiante.",
        "en": "I use student."
      },
      {
        "fr": "L’étudiant / l’étudiante est important.",
        "en": "Student is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "63"
  },
  {
    "headword": "l’examen",
    "meaning": "exam",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les examens",
    "usage": "This is a masculine noun. Learn it with its article: l’examen.",
    "examples": [
      {
        "fr": "J'utilise l’examen.",
        "en": "I use exam."
      },
      {
        "fr": "L’examen est important.",
        "en": "Exam is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "64"
  },
  {
    "headword": "la question",
    "meaning": "question",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les questions",
    "usage": "This is a feminine noun. Learn it with its article: la question.",
    "examples": [
      {
        "fr": "J'utilise une question.",
        "en": "I use question."
      },
      {
        "fr": "La question est important.",
        "en": "Question is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "65"
  },
  {
    "headword": "la réponse",
    "meaning": "answer",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les réponses",
    "usage": "This is a feminine noun. Learn it with its article: la réponse.",
    "examples": [
      {
        "fr": "J'utilise une réponse.",
        "en": "I use answer."
      },
      {
        "fr": "La réponse est important.",
        "en": "Answer is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "66"
  },
  {
    "headword": "le texte",
    "meaning": "text",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les textes",
    "usage": "This is a masculine noun. Learn it with its article: le texte.",
    "examples": [
      {
        "fr": "J'utilise un texte.",
        "en": "I use text."
      },
      {
        "fr": "Le texte est important.",
        "en": "Text is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "67"
  },
  {
    "headword": "la phrase",
    "meaning": "sentence",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les phrases",
    "usage": "This is a feminine noun. Learn it with its article: la phrase.",
    "examples": [
      {
        "fr": "J'utilise une phrase.",
        "en": "I use sentence."
      },
      {
        "fr": "La phrase est important.",
        "en": "Sentence is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "68"
  },
  {
    "headword": "le mot",
    "meaning": "word",
    "type": "noun",
    "section": "Education",
    "gender": "masculine",
    "plural": "les mots",
    "usage": "This is a masculine noun. Learn it with its article: le mot.",
    "examples": [
      {
        "fr": "J'utilise un mot.",
        "en": "I use word."
      },
      {
        "fr": "Le mot est important.",
        "en": "Word is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "69"
  },
  {
    "headword": "la grammaire",
    "meaning": "grammar",
    "type": "noun",
    "section": "Education",
    "gender": "feminine",
    "plural": "les grammaires",
    "usage": "This is a feminine noun. Learn it with its article: la grammaire.",
    "examples": [
      {
        "fr": "J'utilise une grammaire.",
        "en": "I use grammar."
      },
      {
        "fr": "La grammaire est important.",
        "en": "Grammar is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "70"
  },
  {
    "headword": "facile",
    "meaning": "easy",
    "type": "adjective",
    "section": "Education",
    "forms": {
      "masculine": "facile",
      "feminine": "facile",
      "masculinePlural": "faciles",
      "femininePlural": "faciles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est facile.",
        "en": "It is easy."
      },
      {
        "fr": "Elle est facile.",
        "en": "She is easy."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "71"
  },
  {
    "headword": "difficile",
    "meaning": "difficult",
    "type": "adjective",
    "section": "Education",
    "forms": {
      "masculine": "difficile",
      "feminine": "difficile",
      "masculinePlural": "difficiles",
      "femininePlural": "difficiles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est difficile.",
        "en": "It is difficult."
      },
      {
        "fr": "Elle est difficile.",
        "en": "She is difficult."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "72"
  },
  {
    "headword": "clair / claire",
    "meaning": "clear",
    "type": "adjective",
    "section": "Education",
    "forms": {
      "masculine": "clair",
      "feminine": "claire",
      "masculinePlural": "clairs",
      "femininePlural": "claires"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est clair.",
        "en": "It is clear."
      },
      {
        "fr": "Elle est claire.",
        "en": "She is clear."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "73"
  },
  {
    "headword": "prêt / prête",
    "meaning": "ready",
    "type": "adjective",
    "section": "Education",
    "forms": {
      "masculine": "prêt",
      "feminine": "prête",
      "masculinePlural": "prêts",
      "femininePlural": "prêtes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est prêt.",
        "en": "It is ready."
      },
      {
        "fr": "Elle est prête.",
        "en": "She is ready."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "74"
  },
  {
    "headword": "correct / correcte",
    "meaning": "correct",
    "type": "adjective",
    "section": "Education",
    "forms": {
      "masculine": "correct",
      "feminine": "correcte",
      "masculinePlural": "corrects",
      "femininePlural": "correctes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est correct.",
        "en": "It is correct."
      },
      {
        "fr": "Elle est correcte.",
        "en": "She is correct."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "75"
  },
  {
    "headword": "travailler",
    "meaning": "to work",
    "type": "verb",
    "section": "Work",
    "usage": "Use travailler for a job, task, or study effort.",
    "examples": [
      {
        "fr": "Je travaille aujourd’hui.",
        "en": "I work today."
      },
      {
        "fr": "Nous travaillons ensemble.",
        "en": "We work together."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je travaille",
      "tu": "tu travailles",
      "ilElleOn": "il/elle/on travaille",
      "nous": "nous travaillons",
      "vous": "vous travaillez",
      "ilsElles": "ils/elles travaillent"
    },
    "id": "76"
  },
  {
    "headword": "chercher",
    "meaning": "to look for",
    "type": "verb",
    "section": "Work",
    "usage": "Use chercher for looking for a job, place, or answer.",
    "examples": [
      {
        "fr": "Je cherche un emploi.",
        "en": "I am looking for a job."
      },
      {
        "fr": "Ils cherchent une solution.",
        "en": "They are looking for a solution."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je cherche",
      "tu": "tu cherches",
      "ilElleOn": "il/elle/on cherche",
      "nous": "nous cherchons",
      "vous": "vous cherchez",
      "ilsElles": "ils/elles cherchent"
    },
    "id": "77"
  },
  {
    "headword": "gagner",
    "meaning": "to earn / win",
    "type": "verb",
    "section": "Work",
    "usage": "Use gagner for salary or winning.",
    "examples": [
      {
        "fr": "Je gagne de l’expérience.",
        "en": "I gain experience."
      },
      {
        "fr": "Elle gagne bien sa vie.",
        "en": "She earns a good living."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je gagne",
      "tu": "tu gagnes",
      "ilElleOn": "il/elle/on gagne",
      "nous": "nous gagnons",
      "vous": "vous gagnez",
      "ilsElles": "ils/elles gagnent"
    },
    "id": "78"
  },
  {
    "headword": "organiser",
    "meaning": "to organize",
    "type": "verb",
    "section": "Work",
    "usage": "Use organiser for meetings, time, and work.",
    "examples": [
      {
        "fr": "J’organise mon horaire.",
        "en": "I organize my schedule."
      },
      {
        "fr": "Nous organisons une réunion.",
        "en": "We organize a meeting."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’organise",
      "tu": "tu organises",
      "ilElleOn": "il/elle/on organise",
      "nous": "nous organisons",
      "vous": "vous organisez",
      "ilsElles": "ils/elles organisent"
    },
    "id": "79"
  },
  {
    "headword": "participer",
    "meaning": "to participate",
    "type": "verb",
    "section": "Work",
    "usage": "Use participer à + event/activity.",
    "examples": [
      {
        "fr": "Je participe à la réunion.",
        "en": "I participate in the meeting."
      },
      {
        "fr": "Ils participent au projet.",
        "en": "They participate in the project."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je participe",
      "tu": "tu participes",
      "ilElleOn": "il/elle/on participe",
      "nous": "nous participons",
      "vous": "vous participez",
      "ilsElles": "ils/elles participent"
    },
    "id": "80"
  },
  {
    "headword": "gérer",
    "meaning": "to manage",
    "type": "verb",
    "section": "Work",
    "usage": "Use gérer for managing time, tasks, money, or stress.",
    "examples": [
      {
        "fr": "Je gère mon temps.",
        "en": "I manage my time."
      },
      {
        "fr": "Elle gère une équipe.",
        "en": "She manages a team."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je gère",
      "tu": "tu gères",
      "ilElleOn": "il/elle/on gère",
      "nous": "nous gérons",
      "vous": "vous gérez",
      "ilsElles": "ils/elles gèrent"
    },
    "id": "81"
  },
  {
    "headword": "accepter",
    "meaning": "to accept",
    "type": "verb",
    "section": "Work",
    "usage": "Use accepter for offers, jobs, or ideas.",
    "examples": [
      {
        "fr": "J’accepte cette offre.",
        "en": "I accept this offer."
      },
      {
        "fr": "Nous acceptons les conditions.",
        "en": "We accept the conditions."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’accepte",
      "tu": "tu acceptes",
      "ilElleOn": "il/elle/on accepte",
      "nous": "nous acceptons",
      "vous": "vous acceptez",
      "ilsElles": "ils/elles acceptent"
    },
    "id": "82"
  },
  {
    "headword": "refuser",
    "meaning": "to refuse",
    "type": "verb",
    "section": "Work",
    "usage": "Use refuser when you do not accept something.",
    "examples": [
      {
        "fr": "Je refuse cette proposition.",
        "en": "I refuse this proposal."
      },
      {
        "fr": "Il refuse de signer.",
        "en": "He refuses to sign."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je refuse",
      "tu": "tu refuses",
      "ilElleOn": "il/elle/on refuse",
      "nous": "nous refusons",
      "vous": "vous refusez",
      "ilsElles": "ils/elles refusent"
    },
    "id": "83"
  },
  {
    "headword": "le travail",
    "meaning": "work / job",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les travaux",
    "usage": "This is a masculine noun. Learn it with its article: le travail.",
    "examples": [
      {
        "fr": "J'utilise un travail.",
        "en": "I use work / job."
      },
      {
        "fr": "Le travail est important.",
        "en": "Work / job is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "84"
  },
  {
    "headword": "l’emploi",
    "meaning": "employment / job",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les emplois",
    "usage": "This is a masculine noun. Learn it with its article: l’emploi.",
    "examples": [
      {
        "fr": "J'utilise l’emploi.",
        "en": "I use employment / job."
      },
      {
        "fr": "L’emploi est important.",
        "en": "Employment / job is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "85"
  },
  {
    "headword": "le métier",
    "meaning": "profession / trade",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les métiers",
    "usage": "This is a masculine noun. Learn it with its article: le métier.",
    "examples": [
      {
        "fr": "J'utilise un métier.",
        "en": "I use profession / trade."
      },
      {
        "fr": "Le métier est important.",
        "en": "Profession / trade is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "86"
  },
  {
    "headword": "l’entreprise",
    "meaning": "company",
    "type": "noun",
    "section": "Work",
    "gender": "feminine",
    "plural": "les entreprises",
    "usage": "This is a feminine noun. Learn it with its article: l’entreprise.",
    "examples": [
      {
        "fr": "J'utilise l’entreprise.",
        "en": "I use company."
      },
      {
        "fr": "L’entreprise est important.",
        "en": "Company is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "87"
  },
  {
    "headword": "le bureau",
    "meaning": "office / desk",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les bureaux",
    "usage": "This is a masculine noun. Learn it with its article: le bureau.",
    "examples": [
      {
        "fr": "J'utilise un bureau.",
        "en": "I use office / desk."
      },
      {
        "fr": "Le bureau est important.",
        "en": "Office / desk is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "88"
  },
  {
    "headword": "la réunion",
    "meaning": "meeting",
    "type": "noun",
    "section": "Work",
    "gender": "feminine",
    "plural": "les réunions",
    "usage": "This is a feminine noun. Learn it with its article: la réunion.",
    "examples": [
      {
        "fr": "J'utilise une réunion.",
        "en": "I use meeting."
      },
      {
        "fr": "La réunion est important.",
        "en": "Meeting is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "89"
  },
  {
    "headword": "le collègue / la collègue",
    "meaning": "coworker",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les collègues",
    "usage": "This is a masculine noun. Learn it with its article: le collègue / la collègue.",
    "examples": [
      {
        "fr": "J'utilise un collègue / une collègue.",
        "en": "I use coworker."
      },
      {
        "fr": "Le collègue / la collègue est important.",
        "en": "Coworker is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "90"
  },
  {
    "headword": "le patron / la patronne",
    "meaning": "boss",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les patrons / les patronnes",
    "usage": "This is a masculine noun. Learn it with its article: le patron / la patronne.",
    "examples": [
      {
        "fr": "J'utilise un patron / une patronne.",
        "en": "I use boss."
      },
      {
        "fr": "Le patron / la patronne est important.",
        "en": "Boss is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "91"
  },
  {
    "headword": "le salaire",
    "meaning": "salary",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les salaires",
    "usage": "This is a masculine noun. Learn it with its article: le salaire.",
    "examples": [
      {
        "fr": "J'utilise un salaire.",
        "en": "I use salary."
      },
      {
        "fr": "Le salaire est important.",
        "en": "Salary is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "92"
  },
  {
    "headword": "l’horaire",
    "meaning": "schedule",
    "type": "noun",
    "section": "Work",
    "gender": "masculine",
    "plural": "les horaires",
    "usage": "This is a masculine noun. Learn it with its article: l’horaire.",
    "examples": [
      {
        "fr": "J'utilise l’horaire.",
        "en": "I use schedule."
      },
      {
        "fr": "L’horaire est important.",
        "en": "Schedule is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "93"
  },
  {
    "headword": "la tâche",
    "meaning": "task",
    "type": "noun",
    "section": "Work",
    "gender": "feminine",
    "plural": "les tâches",
    "usage": "This is a feminine noun. Learn it with its article: la tâche.",
    "examples": [
      {
        "fr": "J'utilise une tâche.",
        "en": "I use task."
      },
      {
        "fr": "La tâche est important.",
        "en": "Task is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "94"
  },
  {
    "headword": "la responsabilité",
    "meaning": "responsibility",
    "type": "noun",
    "section": "Work",
    "gender": "feminine",
    "plural": "les responsabilités",
    "usage": "This is a feminine noun. Learn it with its article: la responsabilité.",
    "examples": [
      {
        "fr": "J'utilise une responsabilité.",
        "en": "I use responsibility."
      },
      {
        "fr": "La responsabilité est important.",
        "en": "Responsibility is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "95"
  },
  {
    "headword": "occupé / occupée",
    "meaning": "busy",
    "type": "adjective",
    "section": "Work",
    "forms": {
      "masculine": "occupé",
      "feminine": "occupée",
      "masculinePlural": "occupés",
      "femininePlural": "occupées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est occupé.",
        "en": "It is busy."
      },
      {
        "fr": "Elle est occupée.",
        "en": "She is busy."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "96"
  },
  {
    "headword": "professionnel / professionnelle",
    "meaning": "professional",
    "type": "adjective",
    "section": "Work",
    "forms": {
      "masculine": "professionnel",
      "feminine": "professionnelle",
      "masculinePlural": "professionnels",
      "femininePlural": "professionnelles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est professionnel.",
        "en": "It is professional."
      },
      {
        "fr": "Elle est professionnelle.",
        "en": "She is professional."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "97"
  },
  {
    "headword": "efficace",
    "meaning": "efficient / effective",
    "type": "adjective",
    "section": "Work",
    "forms": {
      "masculine": "efficace",
      "feminine": "efficace",
      "masculinePlural": "efficaces",
      "femininePlural": "efficaces"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est efficace.",
        "en": "It is efficient / effective."
      },
      {
        "fr": "Elle est efficace.",
        "en": "She is efficient / effective."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "98"
  },
  {
    "headword": "responsable",
    "meaning": "responsible",
    "type": "adjective",
    "section": "Work",
    "forms": {
      "masculine": "responsable",
      "feminine": "responsable",
      "masculinePlural": "responsables",
      "femininePlural": "responsables"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est responsable.",
        "en": "It is responsible."
      },
      {
        "fr": "Elle est responsable.",
        "en": "She is responsible."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "99"
  },
  {
    "headword": "disponible",
    "meaning": "available",
    "type": "adjective",
    "section": "Work",
    "forms": {
      "masculine": "disponible",
      "feminine": "disponible",
      "masculinePlural": "disponibles",
      "femininePlural": "disponibles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est disponible.",
        "en": "It is available."
      },
      {
        "fr": "Elle est disponible.",
        "en": "She is available."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "100"
  },
  {
    "headword": "aller",
    "meaning": "to go",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use aller to go somewhere and to form the near future: je vais partir.",
    "examples": [
      {
        "fr": "Je vais au travail.",
        "en": "I go to work."
      },
      {
        "fr": "Nous allons à la gare.",
        "en": "We go to the train station."
      }
    ],
    "important": "Aller is irregular. Do not say je alle; say je vais.",
    "conjugation": {
      "je": "je vais",
      "tu": "tu vas",
      "ilElleOn": "il/elle/on va",
      "nous": "nous allons",
      "vous": "vous allez",
      "ilsElles": "ils/elles vont"
    },
    "id": "101"
  },
  {
    "headword": "venir",
    "meaning": "to come",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use venir to come from or toward the speaker.",
    "examples": [
      {
        "fr": "Je viens du Canada.",
        "en": "I come from Canada."
      },
      {
        "fr": "Ils viennent en bus.",
        "en": "They come by bus."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je viens",
      "tu": "tu viens",
      "ilElleOn": "il/elle/on vient",
      "nous": "nous venons",
      "vous": "vous venez",
      "ilsElles": "ils/elles viennent"
    },
    "id": "102"
  },
  {
    "headword": "partir",
    "meaning": "to leave",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use partir when someone leaves.",
    "examples": [
      {
        "fr": "Je pars à huit heures.",
        "en": "I leave at eight."
      },
      {
        "fr": "Nous partons demain.",
        "en": "We leave tomorrow."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je pars",
      "tu": "tu pars",
      "ilElleOn": "il/elle/on part",
      "nous": "nous partons",
      "vous": "vous partez",
      "ilsElles": "ils/elles partent"
    },
    "id": "103"
  },
  {
    "headword": "arriver",
    "meaning": "to arrive",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use arriver when someone arrives.",
    "examples": [
      {
        "fr": "J’arrive bientôt.",
        "en": "I arrive soon."
      },
      {
        "fr": "Le train arrive à midi.",
        "en": "The train arrives at noon."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’arrive",
      "tu": "tu arrives",
      "ilElleOn": "il/elle/on arrive",
      "nous": "nous arrivons",
      "vous": "vous arrivez",
      "ilsElles": "ils/elles arrivent"
    },
    "id": "104"
  },
  {
    "headword": "prendre",
    "meaning": "to take",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use prendre with transport: prendre le bus, le train, le métro.",
    "examples": [
      {
        "fr": "Je prends le bus.",
        "en": "I take the bus."
      },
      {
        "fr": "Nous prenons le train.",
        "en": "We take the train."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je prends",
      "tu": "tu prends",
      "ilElleOn": "il/elle/on prend",
      "nous": "nous prenons",
      "vous": "vous prenez",
      "ilsElles": "ils/elles prennent"
    },
    "id": "105"
  },
  {
    "headword": "conduire",
    "meaning": "to drive",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use conduire for driving a car or vehicle.",
    "examples": [
      {
        "fr": "Je conduis prudemment.",
        "en": "I drive carefully."
      },
      {
        "fr": "Elle conduit au travail.",
        "en": "She drives to work."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je conduis",
      "tu": "tu conduis",
      "ilElleOn": "il/elle/on conduit",
      "nous": "nous conduisons",
      "vous": "vous conduisez",
      "ilsElles": "ils/elles conduisent"
    },
    "id": "106"
  },
  {
    "headword": "marcher",
    "meaning": "to walk / to work",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use marcher for walking. It can also mean a machine works.",
    "examples": [
      {
        "fr": "Je marche jusqu’à l’école.",
        "en": "I walk to school."
      },
      {
        "fr": "Le téléphone ne marche pas.",
        "en": "The phone does not work."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je marche",
      "tu": "tu marches",
      "ilElleOn": "il/elle/on marche",
      "nous": "nous marchons",
      "vous": "vous marchez",
      "ilsElles": "ils/elles marchent"
    },
    "id": "107"
  },
  {
    "headword": "réserver",
    "meaning": "to book / reserve",
    "type": "verb",
    "section": "Transportation",
    "usage": "Use réserver for booking a ticket, hotel, or table.",
    "examples": [
      {
        "fr": "Je réserve un billet.",
        "en": "I book a ticket."
      },
      {
        "fr": "Nous réservons une chambre.",
        "en": "We reserve a room."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je réserve",
      "tu": "tu réserves",
      "ilElleOn": "il/elle/on réserve",
      "nous": "nous réservons",
      "vous": "vous réservez",
      "ilsElles": "ils/elles réservent"
    },
    "id": "108"
  },
  {
    "headword": "le bus",
    "meaning": "bus",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les bus",
    "usage": "This is a masculine noun. Learn it with its article: le bus.",
    "examples": [
      {
        "fr": "J'utilise un bus.",
        "en": "I use bus."
      },
      {
        "fr": "Le bus est important.",
        "en": "Bus is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "109"
  },
  {
    "headword": "le train",
    "meaning": "train",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les trains",
    "usage": "This is a masculine noun. Learn it with its article: le train.",
    "examples": [
      {
        "fr": "J'utilise un train.",
        "en": "I use train."
      },
      {
        "fr": "Le train est important.",
        "en": "Train is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "110"
  },
  {
    "headword": "le métro",
    "meaning": "subway",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les métros",
    "usage": "This is a masculine noun. Learn it with its article: le métro.",
    "examples": [
      {
        "fr": "J'utilise un métro.",
        "en": "I use subway."
      },
      {
        "fr": "Le métro est important.",
        "en": "Subway is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "111"
  },
  {
    "headword": "la voiture",
    "meaning": "car",
    "type": "noun",
    "section": "Transportation",
    "gender": "feminine",
    "plural": "les voitures",
    "usage": "This is a feminine noun. Learn it with its article: la voiture.",
    "examples": [
      {
        "fr": "J'utilise une voiture.",
        "en": "I use car."
      },
      {
        "fr": "La voiture est important.",
        "en": "Car is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "112"
  },
  {
    "headword": "l’avion",
    "meaning": "plane",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les avions",
    "usage": "This is a masculine noun. Learn it with its article: l’avion.",
    "examples": [
      {
        "fr": "J'utilise l’avion.",
        "en": "I use plane."
      },
      {
        "fr": "L’avion est important.",
        "en": "Plane is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "113"
  },
  {
    "headword": "le vélo",
    "meaning": "bike",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les vélos",
    "usage": "This is a masculine noun. Learn it with its article: le vélo.",
    "examples": [
      {
        "fr": "J'utilise un vélo.",
        "en": "I use bike."
      },
      {
        "fr": "Le vélo est important.",
        "en": "Bike is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "114"
  },
  {
    "headword": "le taxi",
    "meaning": "taxi",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les taxis",
    "usage": "This is a masculine noun. Learn it with its article: le taxi.",
    "examples": [
      {
        "fr": "J'utilise un taxi.",
        "en": "I use taxi."
      },
      {
        "fr": "Le taxi est important.",
        "en": "Taxi is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "115"
  },
  {
    "headword": "la gare",
    "meaning": "train station",
    "type": "noun",
    "section": "Transportation",
    "gender": "feminine",
    "plural": "les gares",
    "usage": "This is a feminine noun. Learn it with its article: la gare.",
    "examples": [
      {
        "fr": "J'utilise une gare.",
        "en": "I use train station."
      },
      {
        "fr": "La gare est important.",
        "en": "Train station is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "116"
  },
  {
    "headword": "l’aéroport",
    "meaning": "airport",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les aéroports",
    "usage": "This is a masculine noun. Learn it with its article: l’aéroport.",
    "examples": [
      {
        "fr": "J'utilise l’aéroport.",
        "en": "I use airport."
      },
      {
        "fr": "L’aéroport est important.",
        "en": "Airport is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "117"
  },
  {
    "headword": "l’arrêt",
    "meaning": "stop",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les arrêts",
    "usage": "This is a masculine noun. Learn it with its article: l’arrêt.",
    "examples": [
      {
        "fr": "J'utilise l’arrêt.",
        "en": "I use stop."
      },
      {
        "fr": "L’arrêt est important.",
        "en": "Stop is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "118"
  },
  {
    "headword": "le billet",
    "meaning": "ticket",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les billets",
    "usage": "This is a masculine noun. Learn it with its article: le billet.",
    "examples": [
      {
        "fr": "J'utilise un billet.",
        "en": "I use ticket."
      },
      {
        "fr": "Le billet est important.",
        "en": "Ticket is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "119"
  },
  {
    "headword": "le trajet",
    "meaning": "trip / route",
    "type": "noun",
    "section": "Transportation",
    "gender": "masculine",
    "plural": "les trajets",
    "usage": "This is a masculine noun. Learn it with its article: le trajet.",
    "examples": [
      {
        "fr": "J'utilise un trajet.",
        "en": "I use trip / route."
      },
      {
        "fr": "Le trajet est important.",
        "en": "Trip / route is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "120"
  },
  {
    "headword": "rapide",
    "meaning": "fast",
    "type": "adjective",
    "section": "Transportation",
    "forms": {
      "masculine": "rapide",
      "feminine": "rapide",
      "masculinePlural": "rapides",
      "femininePlural": "rapides"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est rapide.",
        "en": "It is fast."
      },
      {
        "fr": "Elle est rapide.",
        "en": "She is fast."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "121"
  },
  {
    "headword": "lent / lente",
    "meaning": "slow",
    "type": "adjective",
    "section": "Transportation",
    "forms": {
      "masculine": "lent",
      "feminine": "lente",
      "masculinePlural": "lents",
      "femininePlural": "lentes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est lent.",
        "en": "It is slow."
      },
      {
        "fr": "Elle est lente.",
        "en": "She is slow."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "122"
  },
  {
    "headword": "loin",
    "meaning": "far",
    "type": "adjective",
    "section": "Transportation",
    "forms": {
      "masculine": "loin",
      "feminine": "loin",
      "masculinePlural": "loin",
      "femininePlural": "loin"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est loin.",
        "en": "It is far."
      },
      {
        "fr": "Elle est loin.",
        "en": "She is far."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "123"
  },
  {
    "headword": "proche",
    "meaning": "near / close",
    "type": "adjective",
    "section": "Transportation",
    "forms": {
      "masculine": "proche",
      "feminine": "proche",
      "masculinePlural": "proches",
      "femininePlural": "proches"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est proche.",
        "en": "It is near / close."
      },
      {
        "fr": "Elle est proche.",
        "en": "She is near / close."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "124"
  },
  {
    "headword": "bondé / bondée",
    "meaning": "crowded",
    "type": "adjective",
    "section": "Transportation",
    "forms": {
      "masculine": "bondé",
      "feminine": "bondée",
      "masculinePlural": "bondés",
      "femininePlural": "bondées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est bondé.",
        "en": "It is crowded."
      },
      {
        "fr": "Elle est bondée.",
        "en": "She is crowded."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "125"
  },
  {
    "headword": "manger",
    "meaning": "to eat",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use manger for eating food.",
    "examples": [
      {
        "fr": "Je mange du riz.",
        "en": "I eat rice."
      },
      {
        "fr": "Nous mangeons à la maison.",
        "en": "We eat at home."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je mange",
      "tu": "tu manges",
      "ilElleOn": "il/elle/on mange",
      "nous": "nous mangeons",
      "vous": "vous mangez",
      "ilsElles": "ils/elles mangent"
    },
    "id": "126"
  },
  {
    "headword": "boire",
    "meaning": "to drink",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use boire for drinks.",
    "examples": [
      {
        "fr": "Je bois de l’eau.",
        "en": "I drink water."
      },
      {
        "fr": "Elle boit un café.",
        "en": "She drinks a coffee."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je bois",
      "tu": "tu bois",
      "ilElleOn": "il/elle/on boit",
      "nous": "nous buvons",
      "vous": "vous buvez",
      "ilsElles": "ils/elles boivent"
    },
    "id": "127"
  },
  {
    "headword": "cuisiner",
    "meaning": "to cook",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use cuisiner for preparing food.",
    "examples": [
      {
        "fr": "Je cuisine le soir.",
        "en": "I cook in the evening."
      },
      {
        "fr": "Nous cuisinons des légumes.",
        "en": "We cook vegetables."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je cuisine",
      "tu": "tu cuisines",
      "ilElleOn": "il/elle/on cuisine",
      "nous": "nous cuisinons",
      "vous": "vous cuisinez",
      "ilsElles": "ils/elles cuisinent"
    },
    "id": "128"
  },
  {
    "headword": "commander",
    "meaning": "to order",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use commander in a restaurant or online.",
    "examples": [
      {
        "fr": "Je commande une salade.",
        "en": "I order a salad."
      },
      {
        "fr": "Nous commandons au restaurant.",
        "en": "We order at the restaurant."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je commande",
      "tu": "tu commandes",
      "ilElleOn": "il/elle/on commande",
      "nous": "nous commandons",
      "vous": "vous commandez",
      "ilsElles": "ils/elles commandent"
    },
    "id": "129"
  },
  {
    "headword": "goûter",
    "meaning": "to taste / snack",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use goûter to taste something.",
    "examples": [
      {
        "fr": "Je goûte la soupe.",
        "en": "I taste the soup."
      },
      {
        "fr": "Elle goûte le plat.",
        "en": "She tastes the dish."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je goûte",
      "tu": "tu goûtes",
      "ilElleOn": "il/elle/on goûte",
      "nous": "nous goûtons",
      "vous": "vous goûtez",
      "ilsElles": "ils/elles goûtent"
    },
    "id": "130"
  },
  {
    "headword": "préparer",
    "meaning": "to prepare",
    "type": "verb",
    "section": "Kitchen and Food",
    "usage": "Use préparer for making food or getting something ready.",
    "examples": [
      {
        "fr": "Je prépare le dîner.",
        "en": "I prepare dinner."
      },
      {
        "fr": "Nous préparons un repas simple.",
        "en": "We prepare a simple meal."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je prépare",
      "tu": "tu prépares",
      "ilElleOn": "il/elle/on prépare",
      "nous": "nous préparons",
      "vous": "vous préparez",
      "ilsElles": "ils/elles préparent"
    },
    "id": "131"
  },
  {
    "headword": "la pomme",
    "meaning": "apple",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "feminine",
    "plural": "les pommes",
    "usage": "This is a feminine noun. Learn it with its article: la pomme.",
    "examples": [
      {
        "fr": "J'utilise une pomme.",
        "en": "I use apple."
      },
      {
        "fr": "La pomme est important.",
        "en": "Apple is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "132"
  },
  {
    "headword": "le pain",
    "meaning": "bread",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les pains",
    "usage": "This is a masculine noun. Learn it with its article: le pain.",
    "examples": [
      {
        "fr": "J'utilise un pain.",
        "en": "I use bread."
      },
      {
        "fr": "Le pain est important.",
        "en": "Bread is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "133"
  },
  {
    "headword": "le riz",
    "meaning": "rice",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les riz",
    "usage": "This is a masculine noun. Learn it with its article: le riz.",
    "examples": [
      {
        "fr": "J'utilise un riz.",
        "en": "I use rice."
      },
      {
        "fr": "Le riz est important.",
        "en": "Rice is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "134"
  },
  {
    "headword": "les pâtes",
    "meaning": "pasta",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "feminine",
    "plural": "les pâtes",
    "usage": "This is a feminine noun. Learn it with its article: les pâtes.",
    "examples": [
      {
        "fr": "J'utilise les pâtes.",
        "en": "I use pasta."
      },
      {
        "fr": "Les pâtes est important.",
        "en": "Pasta is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "135"
  },
  {
    "headword": "le fromage",
    "meaning": "cheese",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les fromages",
    "usage": "This is a masculine noun. Learn it with its article: le fromage.",
    "examples": [
      {
        "fr": "J'utilise un fromage.",
        "en": "I use cheese."
      },
      {
        "fr": "Le fromage est important.",
        "en": "Cheese is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "136"
  },
  {
    "headword": "le légume",
    "meaning": "vegetable",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les légumes",
    "usage": "This is a masculine noun. Learn it with its article: le légume.",
    "examples": [
      {
        "fr": "J'utilise un légume.",
        "en": "I use vegetable."
      },
      {
        "fr": "Le légume est important.",
        "en": "Vegetable is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "137"
  },
  {
    "headword": "le fruit",
    "meaning": "fruit",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les fruits",
    "usage": "This is a masculine noun. Learn it with its article: le fruit.",
    "examples": [
      {
        "fr": "J'utilise un fruit.",
        "en": "I use fruit."
      },
      {
        "fr": "Le fruit est important.",
        "en": "Fruit is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "138"
  },
  {
    "headword": "l’eau",
    "meaning": "water",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "feminine",
    "plural": "les eaux",
    "usage": "This is a feminine noun. Learn it with its article: l’eau.",
    "examples": [
      {
        "fr": "J'utilise l’eau.",
        "en": "I use water."
      },
      {
        "fr": "L’eau est important.",
        "en": "Water is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "139"
  },
  {
    "headword": "le café",
    "meaning": "coffee",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les cafés",
    "usage": "This is a masculine noun. Learn it with its article: le café.",
    "examples": [
      {
        "fr": "J'utilise un café.",
        "en": "I use coffee."
      },
      {
        "fr": "Le café est important.",
        "en": "Coffee is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "140"
  },
  {
    "headword": "le thé",
    "meaning": "tea",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les thés",
    "usage": "This is a masculine noun. Learn it with its article: le thé.",
    "examples": [
      {
        "fr": "J'utilise un thé.",
        "en": "I use tea."
      },
      {
        "fr": "Le thé est important.",
        "en": "Tea is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "141"
  },
  {
    "headword": "la cuisine",
    "meaning": "kitchen / cooking",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "feminine",
    "plural": "les cuisines",
    "usage": "This is a feminine noun. Learn it with its article: la cuisine.",
    "examples": [
      {
        "fr": "J'utilise une cuisine.",
        "en": "I use kitchen / cooking."
      },
      {
        "fr": "La cuisine est important.",
        "en": "Kitchen / cooking is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "142"
  },
  {
    "headword": "le restaurant",
    "meaning": "restaurant",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les restaurants",
    "usage": "This is a masculine noun. Learn it with its article: le restaurant.",
    "examples": [
      {
        "fr": "J'utilise un restaurant.",
        "en": "I use restaurant."
      },
      {
        "fr": "Le restaurant est important.",
        "en": "Restaurant is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "143"
  },
  {
    "headword": "l’addition",
    "meaning": "bill",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "feminine",
    "plural": "les additions",
    "usage": "This is a feminine noun. Learn it with its article: l’addition.",
    "examples": [
      {
        "fr": "J'utilise l’addition.",
        "en": "I use bill."
      },
      {
        "fr": "L’addition est important.",
        "en": "Bill is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "144"
  },
  {
    "headword": "le repas",
    "meaning": "meal",
    "type": "noun",
    "section": "Kitchen and Food",
    "gender": "masculine",
    "plural": "les repas",
    "usage": "This is a masculine noun. Learn it with its article: le repas.",
    "examples": [
      {
        "fr": "J'utilise un repas.",
        "en": "I use meal."
      },
      {
        "fr": "Le repas est important.",
        "en": "Meal is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "145"
  },
  {
    "headword": "frais / fraîche",
    "meaning": "fresh",
    "type": "adjective",
    "section": "Kitchen and Food",
    "forms": {
      "masculine": "frais",
      "feminine": "fraîche",
      "masculinePlural": "frais",
      "femininePlural": "fraîches"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est frais.",
        "en": "It is fresh."
      },
      {
        "fr": "Elle est fraîche.",
        "en": "She is fresh."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "146"
  },
  {
    "headword": "chaud / chaude",
    "meaning": "hot",
    "type": "adjective",
    "section": "Kitchen and Food",
    "forms": {
      "masculine": "chaud",
      "feminine": "chaude",
      "masculinePlural": "chauds",
      "femininePlural": "chaudes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est chaud.",
        "en": "It is hot."
      },
      {
        "fr": "Elle est chaude.",
        "en": "She is hot."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "147"
  },
  {
    "headword": "froid / froide",
    "meaning": "cold",
    "type": "adjective",
    "section": "Kitchen and Food",
    "forms": {
      "masculine": "froid",
      "feminine": "froide",
      "masculinePlural": "froids",
      "femininePlural": "froides"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est froid.",
        "en": "It is cold."
      },
      {
        "fr": "Elle est froide.",
        "en": "She is cold."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "148"
  },
  {
    "headword": "délicieux / délicieuse",
    "meaning": "delicious",
    "type": "adjective",
    "section": "Kitchen and Food",
    "forms": {
      "masculine": "délicieux",
      "feminine": "délicieuse",
      "masculinePlural": "délicieux",
      "femininePlural": "délicieuses"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est délicieux.",
        "en": "It is delicious."
      },
      {
        "fr": "Elle est délicieuse.",
        "en": "She is delicious."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "149"
  },
  {
    "headword": "végétarien / végétarienne",
    "meaning": "vegetarian",
    "type": "adjective",
    "section": "Kitchen and Food",
    "forms": {
      "masculine": "végétarien",
      "feminine": "végétarienne",
      "masculinePlural": "végétariens",
      "femininePlural": "végétariennes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est végétarien.",
        "en": "It is vegetarian."
      },
      {
        "fr": "Elle est végétarienne.",
        "en": "She is vegetarian."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "150"
  },
  {
    "headword": "se réveiller",
    "meaning": "to wake up",
    "type": "verb",
    "section": "Daily Life",
    "usage": "This is a reflexive verb. The small word changes: me, te, se, nous, vous, se.",
    "examples": [
      {
        "fr": "Je me réveille tôt.",
        "en": "I wake up early."
      },
      {
        "fr": "Nous nous réveillons à sept heures.",
        "en": "We wake up at seven."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je me réveille",
      "tu": "tu te réveilles",
      "ilElleOn": "il/elle/on se réveille",
      "nous": "nous nous réveillons",
      "vous": "vous vous réveillez",
      "ilsElles": "ils/elles se réveillent"
    },
    "id": "151"
  },
  {
    "headword": "se lever",
    "meaning": "to get up",
    "type": "verb",
    "section": "Daily Life",
    "usage": "This is a reflexive verb for getting out of bed or standing up.",
    "examples": [
      {
        "fr": "Je me lève à huit heures.",
        "en": "I get up at eight."
      },
      {
        "fr": "Ils se lèvent tôt.",
        "en": "They get up early."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je me lève",
      "tu": "tu te lèves",
      "ilElleOn": "il/elle/on se lève",
      "nous": "nous nous levons",
      "vous": "vous vous levez",
      "ilsElles": "ils/elles se lèvent"
    },
    "id": "152"
  },
  {
    "headword": "se laver",
    "meaning": "to wash oneself",
    "type": "verb",
    "section": "Daily Life",
    "usage": "This is a reflexive verb. Use it when the person washes themselves.",
    "examples": [
      {
        "fr": "Je me lave le visage.",
        "en": "I wash my face."
      },
      {
        "fr": "Elle se lave les mains.",
        "en": "She washes her hands."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je me lave",
      "tu": "tu te laves",
      "ilElleOn": "il/elle/on se lave",
      "nous": "nous nous lavons",
      "vous": "vous vous lavez",
      "ilsElles": "ils/elles se lavent"
    },
    "id": "153"
  },
  {
    "headword": "s’habiller",
    "meaning": "to get dressed",
    "type": "verb",
    "section": "Daily Life",
    "usage": "This is reflexive. Use it for putting on clothes.",
    "examples": [
      {
        "fr": "Je m’habille vite.",
        "en": "I get dressed quickly."
      },
      {
        "fr": "Nous nous habillons pour sortir.",
        "en": "We get dressed to go out."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je m’habille",
      "tu": "tu t’habilles",
      "ilElleOn": "il/elle/on s’habille",
      "nous": "nous nous habillons",
      "vous": "vous vous habillez",
      "ilsElles": "ils/elles s’habillent"
    },
    "id": "154"
  },
  {
    "headword": "dormir",
    "meaning": "to sleep",
    "type": "verb",
    "section": "Daily Life",
    "usage": "Use dormir for sleep.",
    "examples": [
      {
        "fr": "Je dors tard.",
        "en": "I sleep late."
      },
      {
        "fr": "Elle dort huit heures.",
        "en": "She sleeps eight hours."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je dors",
      "tu": "tu dors",
      "ilElleOn": "il/elle/on dort",
      "nous": "nous dormons",
      "vous": "vous dormez",
      "ilsElles": "ils/elles dorment"
    },
    "id": "155"
  },
  {
    "headword": "faire",
    "meaning": "to do / to make",
    "type": "verb",
    "section": "Daily Life",
    "usage": "Faire is very common: faire du sport, faire les courses, faire attention.",
    "examples": [
      {
        "fr": "Je fais mes devoirs.",
        "en": "I do my homework."
      },
      {
        "fr": "Nous faisons du sport.",
        "en": "We do sports."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je fais",
      "tu": "tu fais",
      "ilElleOn": "il/elle/on fait",
      "nous": "nous faisons",
      "vous": "vous faites",
      "ilsElles": "ils/elles font"
    },
    "id": "156"
  },
  {
    "headword": "attendre",
    "meaning": "to wait",
    "type": "verb",
    "section": "Daily Life",
    "usage": "Use attendre for waiting for someone/something.",
    "examples": [
      {
        "fr": "J’attends le bus.",
        "en": "I wait for the bus."
      },
      {
        "fr": "Nous attendons la réponse.",
        "en": "We wait for the answer."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’attends",
      "tu": "tu attends",
      "ilElleOn": "il/elle/on attend",
      "nous": "nous attendons",
      "vous": "vous attendez",
      "ilsElles": "ils/elles attendent"
    },
    "id": "157"
  },
  {
    "headword": "rentrer",
    "meaning": "to return home",
    "type": "verb",
    "section": "Daily Life",
    "usage": "Use rentrer when you go back home.",
    "examples": [
      {
        "fr": "Je rentre à la maison.",
        "en": "I return home."
      },
      {
        "fr": "Elle rentre après le travail.",
        "en": "She returns after work."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je rentre",
      "tu": "tu rentres",
      "ilElleOn": "il/elle/on rentre",
      "nous": "nous rentrons",
      "vous": "vous rentrez",
      "ilsElles": "ils/elles rentrent"
    },
    "id": "158"
  },
  {
    "headword": "le matin",
    "meaning": "morning",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les matins",
    "usage": "This is a masculine noun. Learn it with its article: le matin.",
    "examples": [
      {
        "fr": "J'utilise un matin.",
        "en": "I use morning."
      },
      {
        "fr": "Le matin est important.",
        "en": "Morning is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "159"
  },
  {
    "headword": "l’après-midi",
    "meaning": "afternoon",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les après-midis",
    "usage": "This is a masculine noun. Learn it with its article: l’après-midi.",
    "examples": [
      {
        "fr": "J'utilise l’après-midi.",
        "en": "I use afternoon."
      },
      {
        "fr": "L’après-midi est important.",
        "en": "Afternoon is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "160"
  },
  {
    "headword": "le soir",
    "meaning": "evening",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les soirs",
    "usage": "This is a masculine noun. Learn it with its article: le soir.",
    "examples": [
      {
        "fr": "J'utilise un soir.",
        "en": "I use evening."
      },
      {
        "fr": "Le soir est important.",
        "en": "Evening is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "161"
  },
  {
    "headword": "la nuit",
    "meaning": "night",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les nuits",
    "usage": "This is a feminine noun. Learn it with its article: la nuit.",
    "examples": [
      {
        "fr": "J'utilise une nuit.",
        "en": "I use night."
      },
      {
        "fr": "La nuit est important.",
        "en": "Night is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "162"
  },
  {
    "headword": "la journée",
    "meaning": "day / daytime",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les journées",
    "usage": "This is a feminine noun. Learn it with its article: la journée.",
    "examples": [
      {
        "fr": "J'utilise une journée.",
        "en": "I use day / daytime."
      },
      {
        "fr": "La journée est important.",
        "en": "Day / daytime is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "163"
  },
  {
    "headword": "l’heure",
    "meaning": "hour / time",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les heures",
    "usage": "This is a feminine noun. Learn it with its article: l’heure.",
    "examples": [
      {
        "fr": "J'utilise l’heure.",
        "en": "I use hour / time."
      },
      {
        "fr": "L’heure est important.",
        "en": "Hour / time is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "164"
  },
  {
    "headword": "la minute",
    "meaning": "minute",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les minutes",
    "usage": "This is a feminine noun. Learn it with its article: la minute.",
    "examples": [
      {
        "fr": "J'utilise une minute.",
        "en": "I use minute."
      },
      {
        "fr": "La minute est important.",
        "en": "Minute is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "165"
  },
  {
    "headword": "l’habitude",
    "meaning": "habit",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les habitudes",
    "usage": "This is a feminine noun. Learn it with its article: l’habitude.",
    "examples": [
      {
        "fr": "J'utilise l’habitude.",
        "en": "I use habit."
      },
      {
        "fr": "L’habitude est important.",
        "en": "Habit is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "166"
  },
  {
    "headword": "la douche",
    "meaning": "shower",
    "type": "noun",
    "section": "Daily Life",
    "gender": "feminine",
    "plural": "les douches",
    "usage": "This is a feminine noun. Learn it with its article: la douche.",
    "examples": [
      {
        "fr": "J'utilise une douche.",
        "en": "I use shower."
      },
      {
        "fr": "La douche est important.",
        "en": "Shower is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "167"
  },
  {
    "headword": "les vêtements",
    "meaning": "clothes",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les vêtements",
    "usage": "This is a masculine noun. Learn it with its article: les vêtements.",
    "examples": [
      {
        "fr": "J'utilise les vêtements.",
        "en": "I use clothes."
      },
      {
        "fr": "Les vêtements est important.",
        "en": "Clothes is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "168"
  },
  {
    "headword": "le rendez-vous",
    "meaning": "appointment",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les rendez-vous",
    "usage": "This is a masculine noun. Learn it with its article: le rendez-vous.",
    "examples": [
      {
        "fr": "J'utilise un rendez-vous.",
        "en": "I use appointment."
      },
      {
        "fr": "Le rendez-vous est important.",
        "en": "Appointment is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "169"
  },
  {
    "headword": "le loisir",
    "meaning": "hobby / leisure",
    "type": "noun",
    "section": "Daily Life",
    "gender": "masculine",
    "plural": "les loisirs",
    "usage": "This is a masculine noun. Learn it with its article: le loisir.",
    "examples": [
      {
        "fr": "J'utilise un loisir.",
        "en": "I use hobby / leisure."
      },
      {
        "fr": "Le loisir est important.",
        "en": "Hobby / leisure is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "170"
  },
  {
    "headword": "tôt",
    "meaning": "early",
    "type": "adjective",
    "section": "Daily Life",
    "forms": {
      "masculine": "tôt",
      "feminine": "tôt",
      "masculinePlural": "tôt",
      "femininePlural": "tôt"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est tôt.",
        "en": "It is early."
      },
      {
        "fr": "Elle est tôt.",
        "en": "She is early."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "171"
  },
  {
    "headword": "tard",
    "meaning": "late",
    "type": "adjective",
    "section": "Daily Life",
    "forms": {
      "masculine": "tard",
      "feminine": "tard",
      "masculinePlural": "tard",
      "femininePlural": "tard"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est tard.",
        "en": "It is late."
      },
      {
        "fr": "Elle est tard.",
        "en": "She is late."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "172"
  },
  {
    "headword": "quotidien / quotidienne",
    "meaning": "daily",
    "type": "adjective",
    "section": "Daily Life",
    "forms": {
      "masculine": "quotidien",
      "feminine": "quotidienne",
      "masculinePlural": "quotidiens",
      "femininePlural": "quotidiennes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est quotidien.",
        "en": "It is daily."
      },
      {
        "fr": "Elle est quotidienne.",
        "en": "She is daily."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "173"
  },
  {
    "headword": "simple",
    "meaning": "simple",
    "type": "adjective",
    "section": "Daily Life",
    "forms": {
      "masculine": "simple",
      "feminine": "simple",
      "masculinePlural": "simples",
      "femininePlural": "simples"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est simple.",
        "en": "It is simple."
      },
      {
        "fr": "Elle est simple.",
        "en": "She is simple."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "174"
  },
  {
    "headword": "normal / normale",
    "meaning": "normal",
    "type": "adjective",
    "section": "Daily Life",
    "forms": {
      "masculine": "normal",
      "feminine": "normale",
      "masculinePlural": "normaux",
      "femininePlural": "normales"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est normal.",
        "en": "It is normal."
      },
      {
        "fr": "Elle est normale.",
        "en": "She is normal."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "175"
  },
  {
    "headword": "habiter",
    "meaning": "to live / reside",
    "type": "verb",
    "section": "Home",
    "usage": "Use habiter for where you live.",
    "examples": [
      {
        "fr": "J’habite au Canada.",
        "en": "I live in Canada."
      },
      {
        "fr": "Nous habitons dans un appartement.",
        "en": "We live in an apartment."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’habite",
      "tu": "tu habites",
      "ilElleOn": "il/elle/on habite",
      "nous": "nous habitons",
      "vous": "vous habitez",
      "ilsElles": "ils/elles habitent"
    },
    "id": "176"
  },
  {
    "headword": "louer",
    "meaning": "to rent",
    "type": "verb",
    "section": "Home",
    "usage": "Use louer for renting a home, car, or room.",
    "examples": [
      {
        "fr": "Je loue un appartement.",
        "en": "I rent an apartment."
      },
      {
        "fr": "Ils louent une maison.",
        "en": "They rent a house."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je loue",
      "tu": "tu loues",
      "ilElleOn": "il/elle/on loue",
      "nous": "nous louons",
      "vous": "vous louez",
      "ilsElles": "ils/elles louent"
    },
    "id": "177"
  },
  {
    "headword": "ranger",
    "meaning": "to tidy / put away",
    "type": "verb",
    "section": "Home",
    "usage": "Use ranger for organizing items or a room.",
    "examples": [
      {
        "fr": "Je range ma chambre.",
        "en": "I tidy my room."
      },
      {
        "fr": "Nous rangeons la cuisine.",
        "en": "We tidy the kitchen."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je range",
      "tu": "tu ranges",
      "ilElleOn": "il/elle/on range",
      "nous": "nous rangeons",
      "vous": "vous rangez",
      "ilsElles": "ils/elles rangent"
    },
    "id": "178"
  },
  {
    "headword": "nettoyer",
    "meaning": "to clean",
    "type": "verb",
    "section": "Home",
    "usage": "Use nettoyer for cleaning surfaces, rooms, or objects.",
    "examples": [
      {
        "fr": "Je nettoie la table.",
        "en": "I clean the table."
      },
      {
        "fr": "Nous nettoyons l’appartement.",
        "en": "We clean the apartment."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je nettoie",
      "tu": "tu nettoies",
      "ilElleOn": "il/elle/on nettoie",
      "nous": "nous nettoyons",
      "vous": "vous nettoyez",
      "ilsElles": "ils/elles nettoient"
    },
    "id": "179"
  },
  {
    "headword": "ouvrir",
    "meaning": "to open",
    "type": "verb",
    "section": "Home",
    "usage": "Use ouvrir for opening a door, window, account, or file.",
    "examples": [
      {
        "fr": "J’ouvre la porte.",
        "en": "I open the door."
      },
      {
        "fr": "Elle ouvre la fenêtre.",
        "en": "She opens the window."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’ouvre",
      "tu": "tu ouvres",
      "ilElleOn": "il/elle/on ouvre",
      "nous": "nous ouvrons",
      "vous": "vous ouvrez",
      "ilsElles": "ils/elles ouvrent"
    },
    "id": "180"
  },
  {
    "headword": "fermer",
    "meaning": "to close",
    "type": "verb",
    "section": "Home",
    "usage": "Use fermer for closing things.",
    "examples": [
      {
        "fr": "Je ferme la porte.",
        "en": "I close the door."
      },
      {
        "fr": "Nous fermons les fenêtres.",
        "en": "We close the windows."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je ferme",
      "tu": "tu fermes",
      "ilElleOn": "il/elle/on ferme",
      "nous": "nous fermons",
      "vous": "vous fermez",
      "ilsElles": "ils/elles ferment"
    },
    "id": "181"
  },
  {
    "headword": "réparer",
    "meaning": "to repair / fix",
    "type": "verb",
    "section": "Home",
    "usage": "Use réparer for fixing something broken.",
    "examples": [
      {
        "fr": "Je répare la chaise.",
        "en": "I fix the chair."
      },
      {
        "fr": "Il répare la machine.",
        "en": "He repairs the machine."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je répare",
      "tu": "tu répares",
      "ilElleOn": "il/elle/on répare",
      "nous": "nous réparons",
      "vous": "vous réparez",
      "ilsElles": "ils/elles réparent"
    },
    "id": "182"
  },
  {
    "headword": "déménager",
    "meaning": "to move homes",
    "type": "verb",
    "section": "Home",
    "usage": "Use déménager when changing home.",
    "examples": [
      {
        "fr": "Je déménage bientôt.",
        "en": "I am moving soon."
      },
      {
        "fr": "Nous déménageons en juillet.",
        "en": "We are moving in July."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je déménage",
      "tu": "tu déménages",
      "ilElleOn": "il/elle/on déménage",
      "nous": "nous déménageons",
      "vous": "vous déménagez",
      "ilsElles": "ils/elles déménagent"
    },
    "id": "183"
  },
  {
    "headword": "la maison",
    "meaning": "house",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les maisons",
    "usage": "This is a feminine noun. Learn it with its article: la maison.",
    "examples": [
      {
        "fr": "J'utilise une maison.",
        "en": "I use house."
      },
      {
        "fr": "La maison est important.",
        "en": "House is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "184"
  },
  {
    "headword": "l’appartement",
    "meaning": "apartment",
    "type": "noun",
    "section": "Home",
    "gender": "masculine",
    "plural": "les appartements",
    "usage": "This is a masculine noun. Learn it with its article: l’appartement.",
    "examples": [
      {
        "fr": "J'utilise l’appartement.",
        "en": "I use apartment."
      },
      {
        "fr": "L’appartement est important.",
        "en": "Apartment is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "185"
  },
  {
    "headword": "la chambre",
    "meaning": "bedroom",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les chambres",
    "usage": "This is a feminine noun. Learn it with its article: la chambre.",
    "examples": [
      {
        "fr": "J'utilise une chambre.",
        "en": "I use bedroom."
      },
      {
        "fr": "La chambre est important.",
        "en": "Bedroom is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "186"
  },
  {
    "headword": "le salon",
    "meaning": "living room",
    "type": "noun",
    "section": "Home",
    "gender": "masculine",
    "plural": "les salons",
    "usage": "This is a masculine noun. Learn it with its article: le salon.",
    "examples": [
      {
        "fr": "J'utilise un salon.",
        "en": "I use living room."
      },
      {
        "fr": "Le salon est important.",
        "en": "Living room is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "187"
  },
  {
    "headword": "la salle de bains",
    "meaning": "bathroom",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les salles de bains",
    "usage": "This is a feminine noun. Learn it with its article: la salle de bains.",
    "examples": [
      {
        "fr": "J'utilise une salun de bains.",
        "en": "I use bathroom."
      },
      {
        "fr": "La salle de bains est important.",
        "en": "Bathroom is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "188"
  },
  {
    "headword": "la porte",
    "meaning": "door",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les portes",
    "usage": "This is a feminine noun. Learn it with its article: la porte.",
    "examples": [
      {
        "fr": "J'utilise une porte.",
        "en": "I use door."
      },
      {
        "fr": "La porte est important.",
        "en": "Door is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "189"
  },
  {
    "headword": "la fenêtre",
    "meaning": "window",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les fenêtres",
    "usage": "This is a feminine noun. Learn it with its article: la fenêtre.",
    "examples": [
      {
        "fr": "J'utilise une fenêtre.",
        "en": "I use window."
      },
      {
        "fr": "La fenêtre est important.",
        "en": "Window is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "190"
  },
  {
    "headword": "la table",
    "meaning": "table",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les tables",
    "usage": "This is a feminine noun. Learn it with its article: la table.",
    "examples": [
      {
        "fr": "J'utilise une table.",
        "en": "I use table."
      },
      {
        "fr": "La table est important.",
        "en": "Table is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "191"
  },
  {
    "headword": "la chaise",
    "meaning": "chair",
    "type": "noun",
    "section": "Home",
    "gender": "feminine",
    "plural": "les chaises",
    "usage": "This is a feminine noun. Learn it with its article: la chaise.",
    "examples": [
      {
        "fr": "J'utilise une chaise.",
        "en": "I use chair."
      },
      {
        "fr": "La chaise est important.",
        "en": "Chair is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "192"
  },
  {
    "headword": "le lit",
    "meaning": "bed",
    "type": "noun",
    "section": "Home",
    "gender": "masculine",
    "plural": "les lits",
    "usage": "This is a masculine noun. Learn it with its article: le lit.",
    "examples": [
      {
        "fr": "J'utilise un lit.",
        "en": "I use bed."
      },
      {
        "fr": "Le lit est important.",
        "en": "Bed is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "193"
  },
  {
    "headword": "le canapé",
    "meaning": "sofa",
    "type": "noun",
    "section": "Home",
    "gender": "masculine",
    "plural": "les canapés",
    "usage": "This is a masculine noun. Learn it with its article: le canapé.",
    "examples": [
      {
        "fr": "J'utilise un canapé.",
        "en": "I use sofa."
      },
      {
        "fr": "Le canapé est important.",
        "en": "Sofa is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "194"
  },
  {
    "headword": "le loyer",
    "meaning": "rent",
    "type": "noun",
    "section": "Home",
    "gender": "masculine",
    "plural": "les loyers",
    "usage": "This is a masculine noun. Learn it with its article: le loyer.",
    "examples": [
      {
        "fr": "J'utilise un loyer.",
        "en": "I use rent."
      },
      {
        "fr": "Le loyer est important.",
        "en": "Rent is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "195"
  },
  {
    "headword": "propre",
    "meaning": "clean",
    "type": "adjective",
    "section": "Home",
    "forms": {
      "masculine": "propre",
      "feminine": "propre",
      "masculinePlural": "propres",
      "femininePlural": "propres"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est propre.",
        "en": "It is clean."
      },
      {
        "fr": "Elle est propre.",
        "en": "She is clean."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "196"
  },
  {
    "headword": "sale",
    "meaning": "dirty",
    "type": "adjective",
    "section": "Home",
    "forms": {
      "masculine": "sale",
      "feminine": "sale",
      "masculinePlural": "sales",
      "femininePlural": "sales"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est sale.",
        "en": "It is dirty."
      },
      {
        "fr": "Elle est sale.",
        "en": "She is dirty."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "197"
  },
  {
    "headword": "spacieux / spacieuse",
    "meaning": "spacious",
    "type": "adjective",
    "section": "Home",
    "forms": {
      "masculine": "spacieux",
      "feminine": "spacieuse",
      "masculinePlural": "spacieux",
      "femininePlural": "spacieuses"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est spacieux.",
        "en": "It is spacious."
      },
      {
        "fr": "Elle est spacieuse.",
        "en": "She is spacious."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "198"
  },
  {
    "headword": "confortable",
    "meaning": "comfortable",
    "type": "adjective",
    "section": "Home",
    "forms": {
      "masculine": "confortable",
      "feminine": "confortable",
      "masculinePlural": "confortables",
      "femininePlural": "confortables"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est confortable.",
        "en": "It is comfortable."
      },
      {
        "fr": "Elle est confortable.",
        "en": "She is comfortable."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "199"
  },
  {
    "headword": "bruyant / bruyante",
    "meaning": "noisy",
    "type": "adjective",
    "section": "Home",
    "forms": {
      "masculine": "bruyant",
      "feminine": "bruyante",
      "masculinePlural": "bruyants",
      "femininePlural": "bruyantes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est bruyant.",
        "en": "It is noisy."
      },
      {
        "fr": "Elle est bruyante.",
        "en": "She is noisy."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "200"
  },
  {
    "headword": "être",
    "meaning": "to be",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Être is used for identity, state, feelings, and many descriptions.",
    "examples": [
      {
        "fr": "Je suis fatiguée.",
        "en": "I am tired."
      },
      {
        "fr": "Nous sommes contents.",
        "en": "We are happy."
      }
    ],
    "important": "Être is irregular and extremely important.",
    "conjugation": {
      "je": "je suis",
      "tu": "tu es",
      "ilElleOn": "il/elle/on est",
      "nous": "nous sommes",
      "vous": "vous êtes",
      "ilsElles": "ils/elles sont"
    },
    "id": "201"
  },
  {
    "headword": "avoir",
    "meaning": "to have",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Avoir means to have, but French also uses it for hunger, thirst, age, and pain.",
    "examples": [
      {
        "fr": "J’ai faim.",
        "en": "I am hungry."
      },
      {
        "fr": "Elle a mal à la tête.",
        "en": "She has a headache."
      }
    ],
    "important": "Do not translate literally: j’ai faim = I am hungry, not I have hunger.",
    "conjugation": {
      "je": "j’ai",
      "tu": "tu as",
      "ilElleOn": "il/elle/on a",
      "nous": "nous avons",
      "vous": "vous avez",
      "ilsElles": "ils/elles ont"
    },
    "id": "202"
  },
  {
    "headword": "se sentir",
    "meaning": "to feel",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Use se sentir to describe how someone feels.",
    "examples": [
      {
        "fr": "Je me sens mieux.",
        "en": "I feel better."
      },
      {
        "fr": "Elle se sent stressée.",
        "en": "She feels stressed."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je me sens",
      "tu": "tu te sens",
      "ilElleOn": "il/elle/on se sent",
      "nous": "nous nous sentons",
      "vous": "vous vous sentez",
      "ilsElles": "ils/elles se sentent"
    },
    "id": "203"
  },
  {
    "headword": "tomber",
    "meaning": "to fall",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Use tomber for falling physically or becoming sick: tomber malade.",
    "examples": [
      {
        "fr": "Je tombe souvent malade en hiver.",
        "en": "I often get sick in winter."
      },
      {
        "fr": "Il tombe dans la rue.",
        "en": "He falls in the street."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je tombe",
      "tu": "tu tombes",
      "ilElleOn": "il/elle/on tombe",
      "nous": "nous tombons",
      "vous": "vous tombez",
      "ilsElles": "ils/elles tombent"
    },
    "id": "204"
  },
  {
    "headword": "souffrir",
    "meaning": "to suffer",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Use souffrir de + problem.",
    "examples": [
      {
        "fr": "Je souffre de stress.",
        "en": "I suffer from stress."
      },
      {
        "fr": "Elle souffre d’un mal de dos.",
        "en": "She suffers from back pain."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je souffre",
      "tu": "tu souffres",
      "ilElleOn": "il/elle/on souffre",
      "nous": "nous souffrons",
      "vous": "vous souffrez",
      "ilsElles": "ils/elles souffrent"
    },
    "id": "205"
  },
  {
    "headword": "guérir",
    "meaning": "to heal / recover",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "Use guérir for recovering from illness or injury.",
    "examples": [
      {
        "fr": "Je guéris lentement.",
        "en": "I heal slowly."
      },
      {
        "fr": "Ils guérissent avec du repos.",
        "en": "They recover with rest."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je guéris",
      "tu": "tu guéris",
      "ilElleOn": "il/elle/on guérit",
      "nous": "nous guérissons",
      "vous": "vous guérissez",
      "ilsElles": "ils/elles guérissent"
    },
    "id": "206"
  },
  {
    "headword": "se reposer",
    "meaning": "to rest",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "This is reflexive. Use it for resting yourself.",
    "examples": [
      {
        "fr": "Je me repose après le travail.",
        "en": "I rest after work."
      },
      {
        "fr": "Nous nous reposons le dimanche.",
        "en": "We rest on Sunday."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je me repose",
      "tu": "tu te reposes",
      "ilElleOn": "il/elle/on se repose",
      "nous": "nous nous reposons",
      "vous": "vous vous reposez",
      "ilsElles": "ils/elles se reposent"
    },
    "id": "207"
  },
  {
    "headword": "s’inquiéter",
    "meaning": "to worry",
    "type": "verb",
    "section": "Health and Feelings",
    "usage": "This is reflexive. Use it for worrying.",
    "examples": [
      {
        "fr": "Je m’inquiète pour ma santé.",
        "en": "I worry about my health."
      },
      {
        "fr": "Elle s’inquiète beaucoup.",
        "en": "She worries a lot."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je m’inquiète",
      "tu": "tu t’inquiètes",
      "ilElleOn": "il/elle/on s’inquiète",
      "nous": "nous nous inquiétons",
      "vous": "vous vous inquiétez",
      "ilsElles": "ils/elles s’inquiètent"
    },
    "id": "208"
  },
  {
    "headword": "la santé",
    "meaning": "health",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les santés",
    "usage": "This is a feminine noun. Learn it with its article: la santé.",
    "examples": [
      {
        "fr": "J'utilise une santé.",
        "en": "I use health."
      },
      {
        "fr": "La santé est important.",
        "en": "Health is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "209"
  },
  {
    "headword": "la maladie",
    "meaning": "illness",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les maladies",
    "usage": "This is a feminine noun. Learn it with its article: la maladie.",
    "examples": [
      {
        "fr": "J'utilise une maladie.",
        "en": "I use illness."
      },
      {
        "fr": "La maladie est important.",
        "en": "Illness is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "210"
  },
  {
    "headword": "la douleur",
    "meaning": "pain",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les douleurs",
    "usage": "This is a feminine noun. Learn it with its article: la douleur.",
    "examples": [
      {
        "fr": "J'utilise une douleur.",
        "en": "I use pain."
      },
      {
        "fr": "La douleur est important.",
        "en": "Pain is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "211"
  },
  {
    "headword": "la tête",
    "meaning": "head",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les têtes",
    "usage": "This is a feminine noun. Learn it with its article: la tête.",
    "examples": [
      {
        "fr": "J'utilise une tête.",
        "en": "I use head."
      },
      {
        "fr": "La tête est important.",
        "en": "Head is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "212"
  },
  {
    "headword": "le ventre",
    "meaning": "stomach / belly",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "masculine",
    "plural": "les ventres",
    "usage": "This is a masculine noun. Learn it with its article: le ventre.",
    "examples": [
      {
        "fr": "J'utilise un ventre.",
        "en": "I use stomach / belly."
      },
      {
        "fr": "Le ventre est important.",
        "en": "Stomach / belly is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "213"
  },
  {
    "headword": "le dos",
    "meaning": "back",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "masculine",
    "plural": "les dos",
    "usage": "This is a masculine noun. Learn it with its article: le dos.",
    "examples": [
      {
        "fr": "J'utilise un dos.",
        "en": "I use back."
      },
      {
        "fr": "Le dos est important.",
        "en": "Back is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "214"
  },
  {
    "headword": "le médecin",
    "meaning": "doctor",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "masculine",
    "plural": "les médecins",
    "usage": "This is a masculine noun. Learn it with its article: le médecin.",
    "examples": [
      {
        "fr": "J'utilise un médecin.",
        "en": "I use doctor."
      },
      {
        "fr": "Le médecin est important.",
        "en": "Doctor is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "215"
  },
  {
    "headword": "le médicament",
    "meaning": "medicine",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "masculine",
    "plural": "les médicaments",
    "usage": "This is a masculine noun. Learn it with its article: le médicament.",
    "examples": [
      {
        "fr": "J'utilise un médicament.",
        "en": "I use medicine."
      },
      {
        "fr": "Le médicament est important.",
        "en": "Medicine is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "216"
  },
  {
    "headword": "le stress",
    "meaning": "stress",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "masculine",
    "plural": "les stress",
    "usage": "This is a masculine noun. Learn it with its article: le stress.",
    "examples": [
      {
        "fr": "J'utilise un stress.",
        "en": "I use stress."
      },
      {
        "fr": "Le stress est important.",
        "en": "Stress is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "217"
  },
  {
    "headword": "la fatigue",
    "meaning": "tiredness",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les fatigues",
    "usage": "This is a feminine noun. Learn it with its article: la fatigue.",
    "examples": [
      {
        "fr": "J'utilise une fatigue.",
        "en": "I use tiredness."
      },
      {
        "fr": "La fatigue est important.",
        "en": "Tiredness is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "218"
  },
  {
    "headword": "la peur",
    "meaning": "fear",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les peurs",
    "usage": "This is a feminine noun. Learn it with its article: la peur.",
    "examples": [
      {
        "fr": "J'utilise une peur.",
        "en": "I use fear."
      },
      {
        "fr": "La peur est important.",
        "en": "Fear is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "219"
  },
  {
    "headword": "la joie",
    "meaning": "joy",
    "type": "noun",
    "section": "Health and Feelings",
    "gender": "feminine",
    "plural": "les joies",
    "usage": "This is a feminine noun. Learn it with its article: la joie.",
    "examples": [
      {
        "fr": "J'utilise une joie.",
        "en": "I use joy."
      },
      {
        "fr": "La joie est important.",
        "en": "Joy is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "220"
  },
  {
    "headword": "fatigué / fatiguée",
    "meaning": "tired",
    "type": "adjective",
    "section": "Health and Feelings",
    "forms": {
      "masculine": "fatigué",
      "feminine": "fatiguée",
      "masculinePlural": "fatigués",
      "femininePlural": "fatiguées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est fatigué.",
        "en": "It is tired."
      },
      {
        "fr": "Elle est fatiguée.",
        "en": "She is tired."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "221"
  },
  {
    "headword": "malade",
    "meaning": "sick",
    "type": "adjective",
    "section": "Health and Feelings",
    "forms": {
      "masculine": "malade",
      "feminine": "malade",
      "masculinePlural": "malades",
      "femininePlural": "malades"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est malade.",
        "en": "It is sick."
      },
      {
        "fr": "Elle est malade.",
        "en": "She is sick."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "222"
  },
  {
    "headword": "content / contente",
    "meaning": "happy",
    "type": "adjective",
    "section": "Health and Feelings",
    "forms": {
      "masculine": "content",
      "feminine": "contente",
      "masculinePlural": "contents",
      "femininePlural": "contentes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est content.",
        "en": "It is happy."
      },
      {
        "fr": "Elle est contente.",
        "en": "She is happy."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "223"
  },
  {
    "headword": "triste",
    "meaning": "sad",
    "type": "adjective",
    "section": "Health and Feelings",
    "forms": {
      "masculine": "triste",
      "feminine": "triste",
      "masculinePlural": "tristes",
      "femininePlural": "tristes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est triste.",
        "en": "It is sad."
      },
      {
        "fr": "Elle est triste.",
        "en": "She is sad."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "224"
  },
  {
    "headword": "stressé / stressée",
    "meaning": "stressed",
    "type": "adjective",
    "section": "Health and Feelings",
    "forms": {
      "masculine": "stressé",
      "feminine": "stressée",
      "masculinePlural": "stressés",
      "femininePlural": "stressées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est stressé.",
        "en": "It is stressed."
      },
      {
        "fr": "Elle est stressée.",
        "en": "She is stressed."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "225"
  },
  {
    "headword": "acheter",
    "meaning": "to buy",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use acheter for buying things.",
    "examples": [
      {
        "fr": "J’achète du pain.",
        "en": "I buy bread."
      },
      {
        "fr": "Nous achetons un billet.",
        "en": "We buy a ticket."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’achète",
      "tu": "tu achètes",
      "ilElleOn": "il/elle/on achète",
      "nous": "nous achetons",
      "vous": "vous achetez",
      "ilsElles": "ils/elles achètent"
    },
    "id": "226"
  },
  {
    "headword": "vendre",
    "meaning": "to sell",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use vendre for selling products or services.",
    "examples": [
      {
        "fr": "Je vends mon téléphone.",
        "en": "I sell my phone."
      },
      {
        "fr": "Le magasin vend des vêtements.",
        "en": "The store sells clothes."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je vends",
      "tu": "tu vends",
      "ilElleOn": "il/elle/on vend",
      "nous": "nous vendons",
      "vous": "vous vendez",
      "ilsElles": "ils/elles vendent"
    },
    "id": "227"
  },
  {
    "headword": "payer",
    "meaning": "to pay",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use payer for paying money.",
    "examples": [
      {
        "fr": "Je paie par carte.",
        "en": "I pay by card."
      },
      {
        "fr": "Nous payons la facture.",
        "en": "We pay the bill."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je paie",
      "tu": "tu paies",
      "ilElleOn": "il/elle/on paie",
      "nous": "nous payons",
      "vous": "vous payez",
      "ilsElles": "ils/elles paient"
    },
    "id": "228"
  },
  {
    "headword": "économiser",
    "meaning": "to save money",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use économiser when saving money, energy, or time.",
    "examples": [
      {
        "fr": "J’économise pour voyager.",
        "en": "I save money to travel."
      },
      {
        "fr": "Ils économisent chaque mois.",
        "en": "They save every month."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’économise",
      "tu": "tu économises",
      "ilElleOn": "il/elle/on économise",
      "nous": "nous économisons",
      "vous": "vous économisez",
      "ilsElles": "ils/elles économisent"
    },
    "id": "229"
  },
  {
    "headword": "dépenser",
    "meaning": "to spend",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use dépenser for spending money.",
    "examples": [
      {
        "fr": "Je dépense trop.",
        "en": "I spend too much."
      },
      {
        "fr": "Nous dépensons moins cette semaine.",
        "en": "We spend less this week."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je dépense",
      "tu": "tu dépenses",
      "ilElleOn": "il/elle/on dépense",
      "nous": "nous dépensons",
      "vous": "vous dépensez",
      "ilsElles": "ils/elles dépensent"
    },
    "id": "230"
  },
  {
    "headword": "rembourser",
    "meaning": "to refund / pay back",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use rembourser for giving money back.",
    "examples": [
      {
        "fr": "Je rembourse mon ami.",
        "en": "I pay back my friend."
      },
      {
        "fr": "Le magasin rembourse le client.",
        "en": "The store refunds the customer."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je rembourse",
      "tu": "tu rembourses",
      "ilElleOn": "il/elle/on rembourse",
      "nous": "nous remboursons",
      "vous": "vous remboursez",
      "ilsElles": "ils/elles remboursent"
    },
    "id": "231"
  },
  {
    "headword": "choisir",
    "meaning": "to choose",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use choisir for choosing an option.",
    "examples": [
      {
        "fr": "Je choisis cette robe.",
        "en": "I choose this dress."
      },
      {
        "fr": "Nous choisissons le moins cher.",
        "en": "We choose the cheapest."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je choisis",
      "tu": "tu choisis",
      "ilElleOn": "il/elle/on choisit",
      "nous": "nous choisissons",
      "vous": "vous choisissez",
      "ilsElles": "ils/elles choisissent"
    },
    "id": "232"
  },
  {
    "headword": "essayer",
    "meaning": "to try",
    "type": "verb",
    "section": "Shopping and Money",
    "usage": "Use essayer for trying clothes, products, or attempts.",
    "examples": [
      {
        "fr": "J’essaie cette veste.",
        "en": "I try this jacket."
      },
      {
        "fr": "Elle essaie de payer en ligne.",
        "en": "She tries to pay online."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’essaie",
      "tu": "tu essaies",
      "ilElleOn": "il/elle/on essaie",
      "nous": "nous essayons",
      "vous": "vous essayez",
      "ilsElles": "ils/elles essaient"
    },
    "id": "233"
  },
  {
    "headword": "l’argent",
    "meaning": "money",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les argents",
    "usage": "This is a masculine noun. Learn it with its article: l’argent.",
    "examples": [
      {
        "fr": "J'utilise l’argent.",
        "en": "I use money."
      },
      {
        "fr": "L’argent est important.",
        "en": "Money is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "234"
  },
  {
    "headword": "le prix",
    "meaning": "price",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les prix",
    "usage": "This is a masculine noun. Learn it with its article: le prix.",
    "examples": [
      {
        "fr": "J'utilise un prix.",
        "en": "I use price."
      },
      {
        "fr": "Le prix est important.",
        "en": "Price is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "235"
  },
  {
    "headword": "la carte",
    "meaning": "card",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "feminine",
    "plural": "les cartes",
    "usage": "This is a feminine noun. Learn it with its article: la carte.",
    "examples": [
      {
        "fr": "J'utilise une carte.",
        "en": "I use card."
      },
      {
        "fr": "La carte est important.",
        "en": "Card is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "236"
  },
  {
    "headword": "le magasin",
    "meaning": "store",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les magasins",
    "usage": "This is a masculine noun. Learn it with its article: le magasin.",
    "examples": [
      {
        "fr": "J'utilise un magasin.",
        "en": "I use store."
      },
      {
        "fr": "Le magasin est important.",
        "en": "Store is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "237"
  },
  {
    "headword": "le marché",
    "meaning": "market",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les marchés",
    "usage": "This is a masculine noun. Learn it with its article: le marché.",
    "examples": [
      {
        "fr": "J'utilise un marché.",
        "en": "I use market."
      },
      {
        "fr": "Le marché est important.",
        "en": "Market is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "238"
  },
  {
    "headword": "la facture",
    "meaning": "bill / invoice",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "feminine",
    "plural": "les factures",
    "usage": "This is a feminine noun. Learn it with its article: la facture.",
    "examples": [
      {
        "fr": "J'utilise une facture.",
        "en": "I use bill / invoice."
      },
      {
        "fr": "La facture est important.",
        "en": "Bill / invoice is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "239"
  },
  {
    "headword": "le reçu",
    "meaning": "receipt",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les reçus",
    "usage": "This is a masculine noun. Learn it with its article: le reçu.",
    "examples": [
      {
        "fr": "J'utilise un reçu.",
        "en": "I use receipt."
      },
      {
        "fr": "Le reçu est important.",
        "en": "Receipt is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "240"
  },
  {
    "headword": "la réduction",
    "meaning": "discount",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "feminine",
    "plural": "les réductions",
    "usage": "This is a feminine noun. Learn it with its article: la réduction.",
    "examples": [
      {
        "fr": "J'utilise une réduction.",
        "en": "I use discount."
      },
      {
        "fr": "La réduction est important.",
        "en": "Discount is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "241"
  },
  {
    "headword": "le client / la cliente",
    "meaning": "customer",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les clients / les clientes",
    "usage": "This is a masculine noun. Learn it with its article: le client / la cliente.",
    "examples": [
      {
        "fr": "J'utilise un client / une cliente.",
        "en": "I use customer."
      },
      {
        "fr": "Le client / la cliente est important.",
        "en": "Customer is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "242"
  },
  {
    "headword": "le produit",
    "meaning": "product",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "masculine",
    "plural": "les produits",
    "usage": "This is a masculine noun. Learn it with its article: le produit.",
    "examples": [
      {
        "fr": "J'utilise un produit.",
        "en": "I use product."
      },
      {
        "fr": "Le produit est important.",
        "en": "Product is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "243"
  },
  {
    "headword": "la taille",
    "meaning": "size",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "feminine",
    "plural": "les tailles",
    "usage": "This is a feminine noun. Learn it with its article: la taille.",
    "examples": [
      {
        "fr": "J'utilise une taille.",
        "en": "I use size."
      },
      {
        "fr": "La taille est important.",
        "en": "Size is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "244"
  },
  {
    "headword": "la couleur",
    "meaning": "color",
    "type": "noun",
    "section": "Shopping and Money",
    "gender": "feminine",
    "plural": "les couleurs",
    "usage": "This is a feminine noun. Learn it with its article: la couleur.",
    "examples": [
      {
        "fr": "J'utilise une couleur.",
        "en": "I use color."
      },
      {
        "fr": "La couleur est important.",
        "en": "Color is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "245"
  },
  {
    "headword": "cher / chère",
    "meaning": "expensive",
    "type": "adjective",
    "section": "Shopping and Money",
    "forms": {
      "masculine": "cher",
      "feminine": "chère",
      "masculinePlural": "chers",
      "femininePlural": "chères"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est cher.",
        "en": "It is expensive."
      },
      {
        "fr": "Elle est chère.",
        "en": "She is expensive."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "246"
  },
  {
    "headword": "bon marché",
    "meaning": "cheap / inexpensive",
    "type": "adjective",
    "section": "Shopping and Money",
    "forms": {
      "masculine": "bon marché",
      "feminine": "bon marché",
      "masculinePlural": "bon marché",
      "femininePlural": "bon marché"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est bon marché.",
        "en": "It is cheap / inexpensive."
      },
      {
        "fr": "Elle est bon marché.",
        "en": "She is cheap / inexpensive."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "247"
  },
  {
    "headword": "gratuit / gratuite",
    "meaning": "free",
    "type": "adjective",
    "section": "Shopping and Money",
    "forms": {
      "masculine": "gratuit",
      "feminine": "gratuite",
      "masculinePlural": "gratuits",
      "femininePlural": "gratuites"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est gratuit.",
        "en": "It is free."
      },
      {
        "fr": "Elle est gratuite.",
        "en": "She is free."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "248"
  },
  {
    "headword": "neuf / neuve",
    "meaning": "brand-new",
    "type": "adjective",
    "section": "Shopping and Money",
    "forms": {
      "masculine": "neuf",
      "feminine": "neuve",
      "masculinePlural": "neufs",
      "femininePlural": "neuves"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est neuf.",
        "en": "It is brand-new."
      },
      {
        "fr": "Elle est neuve.",
        "en": "She is brand-new."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "249"
  },
  {
    "headword": "disponible",
    "meaning": "available",
    "type": "adjective",
    "section": "Shopping and Money",
    "forms": {
      "masculine": "disponible",
      "feminine": "disponible",
      "masculinePlural": "disponibles",
      "femininePlural": "disponibles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est disponible.",
        "en": "It is available."
      },
      {
        "fr": "Elle est disponible.",
        "en": "She is available."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "250"
  },
  {
    "headword": "demander",
    "meaning": "to ask / request",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use demander for asking a question or requesting a service.",
    "examples": [
      {
        "fr": "Je demande de l’aide.",
        "en": "I ask for help."
      },
      {
        "fr": "Nous demandons un document.",
        "en": "We request a document."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je demande",
      "tu": "tu demandes",
      "ilElleOn": "il/elle/on demande",
      "nous": "nous demandons",
      "vous": "vous demandez",
      "ilsElles": "ils/elles demandent"
    },
    "id": "251"
  },
  {
    "headword": "remplir",
    "meaning": "to fill out",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use remplir for filling out a form.",
    "examples": [
      {
        "fr": "Je remplis le formulaire.",
        "en": "I fill out the form."
      },
      {
        "fr": "Elle remplit une demande.",
        "en": "She fills out an application."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je remplis",
      "tu": "tu remplis",
      "ilElleOn": "il/elle/on remplit",
      "nous": "nous remplissons",
      "vous": "vous remplissez",
      "ilsElles": "ils/elles remplissent"
    },
    "id": "252"
  },
  {
    "headword": "signer",
    "meaning": "to sign",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use signer for signing documents or contracts.",
    "examples": [
      {
        "fr": "Je signe le contrat.",
        "en": "I sign the contract."
      },
      {
        "fr": "Nous signons le formulaire.",
        "en": "We sign the form."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je signe",
      "tu": "tu signes",
      "ilElleOn": "il/elle/on signe",
      "nous": "nous signons",
      "vous": "vous signez",
      "ilsElles": "ils/elles signent"
    },
    "id": "253"
  },
  {
    "headword": "envoyer",
    "meaning": "to send",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use envoyer for sending emails, documents, or messages.",
    "examples": [
      {
        "fr": "J’envoie un courriel.",
        "en": "I send an email."
      },
      {
        "fr": "Nous envoyons les documents.",
        "en": "We send the documents."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’envoie",
      "tu": "tu envoies",
      "ilElleOn": "il/elle/on envoie",
      "nous": "nous envoyons",
      "vous": "vous envoyez",
      "ilsElles": "ils/elles envoient"
    },
    "id": "254"
  },
  {
    "headword": "recevoir",
    "meaning": "to receive",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use recevoir for receiving emails, letters, calls, or documents.",
    "examples": [
      {
        "fr": "Je reçois une lettre.",
        "en": "I receive a letter."
      },
      {
        "fr": "Ils reçoivent une réponse.",
        "en": "They receive an answer."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je reçois",
      "tu": "tu reçois",
      "ilElleOn": "il/elle/on reçoit",
      "nous": "nous recevons",
      "vous": "vous recevez",
      "ilsElles": "ils/elles reçoivent"
    },
    "id": "255"
  },
  {
    "headword": "annuler",
    "meaning": "to cancel",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use annuler for cancelling appointments, orders, or plans.",
    "examples": [
      {
        "fr": "J’annule le rendez-vous.",
        "en": "I cancel the appointment."
      },
      {
        "fr": "Le bureau annule la demande.",
        "en": "The office cancels the request."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’annule",
      "tu": "tu annules",
      "ilElleOn": "il/elle/on annule",
      "nous": "nous annulons",
      "vous": "vous annulez",
      "ilsElles": "ils/elles annulent"
    },
    "id": "256"
  },
  {
    "headword": "confirmer",
    "meaning": "to confirm",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use confirmer for confirming information or appointments.",
    "examples": [
      {
        "fr": "Je confirme mon rendez-vous.",
        "en": "I confirm my appointment."
      },
      {
        "fr": "Nous confirmons les détails.",
        "en": "We confirm the details."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je confirme",
      "tu": "tu confirmes",
      "ilElleOn": "il/elle/on confirme",
      "nous": "nous confirmons",
      "vous": "vous confirmez",
      "ilsElles": "ils/elles confirment"
    },
    "id": "257"
  },
  {
    "headword": "attacher",
    "meaning": "to attach",
    "type": "verb",
    "section": "Admin and Services",
    "usage": "Use attacher for attaching a file or fastening something.",
    "examples": [
      {
        "fr": "J’attache le document.",
        "en": "I attach the document."
      },
      {
        "fr": "Elle attache une photo.",
        "en": "She attaches a photo."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’attache",
      "tu": "tu attaches",
      "ilElleOn": "il/elle/on attache",
      "nous": "nous attachons",
      "vous": "vous attachez",
      "ilsElles": "ils/elles attachent"
    },
    "id": "258"
  },
  {
    "headword": "le formulaire",
    "meaning": "form",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les formulaires",
    "usage": "This is a masculine noun. Learn it with its article: le formulaire.",
    "examples": [
      {
        "fr": "J'utilise un formulaire.",
        "en": "I use form."
      },
      {
        "fr": "Le formulaire est important.",
        "en": "Form is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "259"
  },
  {
    "headword": "le document",
    "meaning": "document",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les documents",
    "usage": "This is a masculine noun. Learn it with its article: le document.",
    "examples": [
      {
        "fr": "J'utilise un document.",
        "en": "I use document."
      },
      {
        "fr": "Le document est important.",
        "en": "Document is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "260"
  },
  {
    "headword": "la demande",
    "meaning": "request / application",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "feminine",
    "plural": "les demandes",
    "usage": "This is a feminine noun. Learn it with its article: la demande.",
    "examples": [
      {
        "fr": "J'utilise une demande.",
        "en": "I use request / application."
      },
      {
        "fr": "La demande est important.",
        "en": "Request / application is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "261"
  },
  {
    "headword": "le dossier",
    "meaning": "file / case",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les dossiers",
    "usage": "This is a masculine noun. Learn it with its article: le dossier.",
    "examples": [
      {
        "fr": "J'utilise un dossier.",
        "en": "I use file / case."
      },
      {
        "fr": "Le dossier est important.",
        "en": "File / case is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "262"
  },
  {
    "headword": "le rendez-vous",
    "meaning": "appointment",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les rendez-vous",
    "usage": "This is a masculine noun. Learn it with its article: le rendez-vous.",
    "examples": [
      {
        "fr": "J'utilise un rendez-vous.",
        "en": "I use appointment."
      },
      {
        "fr": "Le rendez-vous est important.",
        "en": "Appointment is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "263"
  },
  {
    "headword": "le permis",
    "meaning": "permit / licence",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les permis",
    "usage": "This is a masculine noun. Learn it with its article: le permis.",
    "examples": [
      {
        "fr": "J'utilise un permis.",
        "en": "I use permit / licence."
      },
      {
        "fr": "Le permis est important.",
        "en": "Permit / licence is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "264"
  },
  {
    "headword": "la preuve",
    "meaning": "proof",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "feminine",
    "plural": "les preuves",
    "usage": "This is a feminine noun. Learn it with its article: la preuve.",
    "examples": [
      {
        "fr": "J'utilise une preuve.",
        "en": "I use proof."
      },
      {
        "fr": "La preuve est important.",
        "en": "Proof is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "265"
  },
  {
    "headword": "l’adresse",
    "meaning": "address",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "feminine",
    "plural": "les adresses",
    "usage": "This is a feminine noun. Learn it with its article: l’adresse.",
    "examples": [
      {
        "fr": "J'utilise l’adresse.",
        "en": "I use address."
      },
      {
        "fr": "L’adresse est important.",
        "en": "Address is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "266"
  },
  {
    "headword": "le numéro",
    "meaning": "number",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les numéros",
    "usage": "This is a masculine noun. Learn it with its article: le numéro.",
    "examples": [
      {
        "fr": "J'utilise un numéro.",
        "en": "I use number."
      },
      {
        "fr": "Le numéro est important.",
        "en": "Number is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "267"
  },
  {
    "headword": "le service",
    "meaning": "service",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les services",
    "usage": "This is a masculine noun. Learn it with its article: le service.",
    "examples": [
      {
        "fr": "J'utilise un service.",
        "en": "I use service."
      },
      {
        "fr": "Le service est important.",
        "en": "Service is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "268"
  },
  {
    "headword": "le bureau",
    "meaning": "office",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "masculine",
    "plural": "les bureaux",
    "usage": "This is a masculine noun. Learn it with its article: le bureau.",
    "examples": [
      {
        "fr": "J'utilise un bureau.",
        "en": "I use office."
      },
      {
        "fr": "Le bureau est important.",
        "en": "Office is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "269"
  },
  {
    "headword": "la signature",
    "meaning": "signature",
    "type": "noun",
    "section": "Admin and Services",
    "gender": "feminine",
    "plural": "les signatures",
    "usage": "This is a feminine noun. Learn it with its article: la signature.",
    "examples": [
      {
        "fr": "J'utilise une signature.",
        "en": "I use signature."
      },
      {
        "fr": "La signature est important.",
        "en": "Signature is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "270"
  },
  {
    "headword": "valide",
    "meaning": "valid",
    "type": "adjective",
    "section": "Admin and Services",
    "forms": {
      "masculine": "valide",
      "feminine": "valide",
      "masculinePlural": "valides",
      "femininePlural": "valides"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est valide.",
        "en": "It is valid."
      },
      {
        "fr": "Elle est valide.",
        "en": "She is valid."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "271"
  },
  {
    "headword": "obligatoire",
    "meaning": "mandatory",
    "type": "adjective",
    "section": "Admin and Services",
    "forms": {
      "masculine": "obligatoire",
      "feminine": "obligatoire",
      "masculinePlural": "obligatoires",
      "femininePlural": "obligatoires"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est obligatoire.",
        "en": "It is mandatory."
      },
      {
        "fr": "Elle est obligatoire.",
        "en": "She is mandatory."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "272"
  },
  {
    "headword": "officiel / officielle",
    "meaning": "official",
    "type": "adjective",
    "section": "Admin and Services",
    "forms": {
      "masculine": "officiel",
      "feminine": "officielle",
      "masculinePlural": "officiels",
      "femininePlural": "officielles"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est officiel.",
        "en": "It is official."
      },
      {
        "fr": "Elle est officielle.",
        "en": "She is official."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "273"
  },
  {
    "headword": "complet / complète",
    "meaning": "complete",
    "type": "adjective",
    "section": "Admin and Services",
    "forms": {
      "masculine": "complet",
      "feminine": "complète",
      "masculinePlural": "complets",
      "femininePlural": "complètes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est complet.",
        "en": "It is complete."
      },
      {
        "fr": "Elle est complète.",
        "en": "She is complete."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "274"
  },
  {
    "headword": "urgent / urgente",
    "meaning": "urgent",
    "type": "adjective",
    "section": "Admin and Services",
    "forms": {
      "masculine": "urgent",
      "feminine": "urgente",
      "masculinePlural": "urgents",
      "femininePlural": "urgentes"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est urgent.",
        "en": "It is urgent."
      },
      {
        "fr": "Elle est urgente.",
        "en": "She is urgent."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "275"
  },
  {
    "headword": "parler",
    "meaning": "to speak",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use parler for speaking. Use parler à someone and parler de something.",
    "examples": [
      {
        "fr": "Je parle français.",
        "en": "I speak French."
      },
      {
        "fr": "Nous parlons de ce problème.",
        "en": "We talk about this problem."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je parle",
      "tu": "tu parles",
      "ilElleOn": "il/elle/on parle",
      "nous": "nous parlons",
      "vous": "vous parlez",
      "ilsElles": "ils/elles parlent"
    },
    "id": "276"
  },
  {
    "headword": "écouter",
    "meaning": "to listen",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use écouter for listening to someone or something.",
    "examples": [
      {
        "fr": "J’écoute le message.",
        "en": "I listen to the message."
      },
      {
        "fr": "Elle écoute son professeur.",
        "en": "She listens to her teacher."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’écoute",
      "tu": "tu écoutes",
      "ilElleOn": "il/elle/on écoute",
      "nous": "nous écoutons",
      "vous": "vous écoutez",
      "ilsElles": "ils/elles écoutent"
    },
    "id": "277"
  },
  {
    "headword": "appeler",
    "meaning": "to call",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use appeler for calling someone or naming something.",
    "examples": [
      {
        "fr": "J’appelle ma mère.",
        "en": "I call my mother."
      },
      {
        "fr": "Nous appelons le service client.",
        "en": "We call customer service."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’appelle",
      "tu": "tu appelles",
      "ilElleOn": "il/elle/on appelle",
      "nous": "nous appelons",
      "vous": "vous appelez",
      "ilsElles": "ils/elles appellent"
    },
    "id": "278"
  },
  {
    "headword": "utiliser",
    "meaning": "to use",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use utiliser for tools, apps, and services.",
    "examples": [
      {
        "fr": "J’utilise une application.",
        "en": "I use an app."
      },
      {
        "fr": "Ils utilisent Internet.",
        "en": "They use the Internet."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’utilise",
      "tu": "tu utilises",
      "ilElleOn": "il/elle/on utilise",
      "nous": "nous utilisons",
      "vous": "vous utilisez",
      "ilsElles": "ils/elles utilisent"
    },
    "id": "279"
  },
  {
    "headword": "télécharger",
    "meaning": "to download",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use télécharger for downloading files or apps.",
    "examples": [
      {
        "fr": "Je télécharge le fichier.",
        "en": "I download the file."
      },
      {
        "fr": "Nous téléchargeons une application.",
        "en": "We download an app."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je télécharge",
      "tu": "tu télécharges",
      "ilElleOn": "il/elle/on télécharge",
      "nous": "nous téléchargeons",
      "vous": "vous téléchargez",
      "ilsElles": "ils/elles téléchargent"
    },
    "id": "280"
  },
  {
    "headword": "publier",
    "meaning": "to publish / post",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use publier for publishing or posting online.",
    "examples": [
      {
        "fr": "Je publie une photo.",
        "en": "I post a photo."
      },
      {
        "fr": "Ils publient un message.",
        "en": "They publish a message."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "je publie",
      "tu": "tu publies",
      "ilElleOn": "il/elle/on publie",
      "nous": "nous publions",
      "vous": "vous publiez",
      "ilsElles": "ils/elles publient"
    },
    "id": "281"
  },
  {
    "headword": "enregistrer",
    "meaning": "to save / record",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use enregistrer for saving a file or recording audio/video.",
    "examples": [
      {
        "fr": "J’enregistre le fichier.",
        "en": "I save the file."
      },
      {
        "fr": "Nous enregistrons la conversation.",
        "en": "We record the conversation."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’enregistre",
      "tu": "tu enregistres",
      "ilElleOn": "il/elle/on enregistre",
      "nous": "nous enregistrons",
      "vous": "vous enregistrez",
      "ilsElles": "ils/elles enregistrent"
    },
    "id": "282"
  },
  {
    "headword": "imprimer",
    "meaning": "to print",
    "type": "verb",
    "section": "Technology and Communication",
    "usage": "Use imprimer for printing documents.",
    "examples": [
      {
        "fr": "J’imprime le document.",
        "en": "I print the document."
      },
      {
        "fr": "Elle imprime la facture.",
        "en": "She prints the invoice."
      }
    ],
    "important": "Because this is a verb, learn the full present form with je, tu, il/elle/on, nous, vous, and ils/elles.",
    "conjugation": {
      "je": "j’imprime",
      "tu": "tu imprimes",
      "ilElleOn": "il/elle/on imprime",
      "nous": "nous imprimons",
      "vous": "vous imprimez",
      "ilsElles": "ils/elles impriment"
    },
    "id": "283"
  },
  {
    "headword": "le téléphone",
    "meaning": "phone",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les téléphones",
    "usage": "This is a masculine noun. Learn it with its article: le téléphone.",
    "examples": [
      {
        "fr": "J'utilise un téléphone.",
        "en": "I use phone."
      },
      {
        "fr": "Le téléphone est important.",
        "en": "Phone is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "284"
  },
  {
    "headword": "l’ordinateur",
    "meaning": "computer",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les ordinateurs",
    "usage": "This is a masculine noun. Learn it with its article: l’ordinateur.",
    "examples": [
      {
        "fr": "J'utilise l’ordinateur.",
        "en": "I use computer."
      },
      {
        "fr": "L’ordinateur est important.",
        "en": "Computer is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "285"
  },
  {
    "headword": "l’application",
    "meaning": "app / application",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "feminine",
    "plural": "les applications",
    "usage": "This is a feminine noun. Learn it with its article: l’application.",
    "examples": [
      {
        "fr": "J'utilise l’application.",
        "en": "I use app / application."
      },
      {
        "fr": "L’application est important.",
        "en": "App / application is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "286"
  },
  {
    "headword": "le message",
    "meaning": "message",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les messages",
    "usage": "This is a masculine noun. Learn it with its article: le message.",
    "examples": [
      {
        "fr": "J'utilise un message.",
        "en": "I use message."
      },
      {
        "fr": "Le message est important.",
        "en": "Message is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "287"
  },
  {
    "headword": "le courriel",
    "meaning": "email",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les courriels",
    "usage": "This is a masculine noun. Learn it with its article: le courriel.",
    "examples": [
      {
        "fr": "J'utilise un courriel.",
        "en": "I use email."
      },
      {
        "fr": "Le courriel est important.",
        "en": "Email is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "288"
  },
  {
    "headword": "l’appel",
    "meaning": "call",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les appels",
    "usage": "This is a masculine noun. Learn it with its article: l’appel.",
    "examples": [
      {
        "fr": "J'utilise l’appel.",
        "en": "I use call."
      },
      {
        "fr": "L’appel est important.",
        "en": "Call is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "289"
  },
  {
    "headword": "le fichier",
    "meaning": "file",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les fichiers",
    "usage": "This is a masculine noun. Learn it with its article: le fichier.",
    "examples": [
      {
        "fr": "J'utilise un fichier.",
        "en": "I use file."
      },
      {
        "fr": "Le fichier est important.",
        "en": "File is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "290"
  },
  {
    "headword": "le mot de passe",
    "meaning": "password",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les mots de passe",
    "usage": "This is a masculine noun. Learn it with its article: le mot de passe.",
    "examples": [
      {
        "fr": "J'utilise un mot de passe.",
        "en": "I use password."
      },
      {
        "fr": "Le mot de passe est important.",
        "en": "Password is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "291"
  },
  {
    "headword": "l’écran",
    "meaning": "screen",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les écrans",
    "usage": "This is a masculine noun. Learn it with its article: l’écran.",
    "examples": [
      {
        "fr": "J'utilise l’écran.",
        "en": "I use screen."
      },
      {
        "fr": "L’écran est important.",
        "en": "Screen is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "292"
  },
  {
    "headword": "le réseau",
    "meaning": "network",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les réseaux",
    "usage": "This is a masculine noun. Learn it with its article: le réseau.",
    "examples": [
      {
        "fr": "J'utilise un réseau.",
        "en": "I use network."
      },
      {
        "fr": "Le réseau est important.",
        "en": "Network is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "293"
  },
  {
    "headword": "le site web",
    "meaning": "website",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "masculine",
    "plural": "les sites web",
    "usage": "This is a masculine noun. Learn it with its article: le site web.",
    "examples": [
      {
        "fr": "J'utilise un site web.",
        "en": "I use website."
      },
      {
        "fr": "Le site web est important.",
        "en": "Website is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "294"
  },
  {
    "headword": "la connexion",
    "meaning": "connection",
    "type": "noun",
    "section": "Technology and Communication",
    "gender": "feminine",
    "plural": "les connexions",
    "usage": "This is a feminine noun. Learn it with its article: la connexion.",
    "examples": [
      {
        "fr": "J'utilise une connexion.",
        "en": "I use connection."
      },
      {
        "fr": "La connexion est important.",
        "en": "Connection is important."
      }
    ],
    "important": "French nouns have gender. Memorize the article with the word, not after.",
    "id": "295"
  },
  {
    "headword": "numérique",
    "meaning": "digital",
    "type": "adjective",
    "section": "Technology and Communication",
    "forms": {
      "masculine": "numérique",
      "feminine": "numérique",
      "masculinePlural": "numériques",
      "femininePlural": "numériques"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est numérique.",
        "en": "It is digital."
      },
      {
        "fr": "Elle est numérique.",
        "en": "She is digital."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "296"
  },
  {
    "headword": "connecté / connectée",
    "meaning": "connected",
    "type": "adjective",
    "section": "Technology and Communication",
    "forms": {
      "masculine": "connecté",
      "feminine": "connectée",
      "masculinePlural": "connectés",
      "femininePlural": "connectées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est connecté.",
        "en": "It is connected."
      },
      {
        "fr": "Elle est connectée.",
        "en": "She is connected."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "297"
  },
  {
    "headword": "privé / privée",
    "meaning": "private",
    "type": "adjective",
    "section": "Technology and Communication",
    "forms": {
      "masculine": "privé",
      "feminine": "privée",
      "masculinePlural": "privés",
      "femininePlural": "privées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est privé.",
        "en": "It is private."
      },
      {
        "fr": "Elle est privée.",
        "en": "She is private."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "298"
  },
  {
    "headword": "public / publique",
    "meaning": "public",
    "type": "adjective",
    "section": "Technology and Communication",
    "forms": {
      "masculine": "public",
      "feminine": "publique",
      "masculinePlural": "publics",
      "femininePlural": "publiques"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est public.",
        "en": "It is public."
      },
      {
        "fr": "Elle est publique.",
        "en": "She is public."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "299"
  },
  {
    "headword": "sécurisé / sécurisée",
    "meaning": "secure",
    "type": "adjective",
    "section": "Technology and Communication",
    "forms": {
      "masculine": "sécurisé",
      "feminine": "sécurisée",
      "masculinePlural": "sécurisés",
      "femininePlural": "sécurisées"
    },
    "usage": "Use this adjective to describe a person, object, situation, or idea. Match it with masculine/feminine and singular/plural nouns.",
    "examples": [
      {
        "fr": "C'est sécurisé.",
        "en": "It is secure."
      },
      {
        "fr": "Elle est sécurisée.",
        "en": "She is secure."
      }
    ],
    "important": "Adjectives usually change form in French. Check masculine, feminine, and plural forms.",
    "id": "300"
  }
];
