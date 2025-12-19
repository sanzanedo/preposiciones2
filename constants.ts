
import { VerbData } from './types';

export const COMMON_VERBS: VerbData[] = [
  // CATEGORÍA: A (Contraste principal: IT usa 'di' o 'Ø' o 'in')
  {
    id: 'a-1',
    spanish: 'Ir',
    preposition: 'a',
    italian: 'Andare',
    italianPreposition: 'in / a',
    example: 'Este verano voy a Alemania en tren.',
    translation: 'Quest\'estate vado in Germania in treno.',
    note: 'En español, el destino de movimiento siempre es "A", nunca "EN" (in).'
  },
  {
    id: 'a-2',
    spanish: 'Negarse',
    preposition: 'a',
    italian: 'Rifiutarsi',
    italianPreposition: 'di',
    example: 'Se niega a firmar el contrato.',
    translation: 'Si rifiuta di firmare il contratto.',
    note: 'Contraste neto: Negarse A (ES) vs Rifiutarsi DI (IT).'
  },
  {
    id: 'a-3',
    spanish: 'Oler',
    preposition: 'a',
    italian: 'Profumare / Sapere',
    italianPreposition: 'di',
    example: 'La cocina huele a pan recién hecho.',
    translation: 'La cucina profuma di pane appena sfornato.',
    note: 'Contraste: Oler A (ES) vs Profumare DI (IT).'
  },
  {
    id: 'a-4',
    spanish: 'Saber',
    preposition: 'a',
    italian: 'Sapere',
    italianPreposition: 'di',
    example: 'Este jarabe sabe a fresa.',
    translation: 'Questo sciroppo sa di fragola.',
    note: 'Contraste: Saber A (ES) vs Sapere DI (IT).'
  },
  {
    id: 'a-5',
    spanish: 'Quedar',
    preposition: 'a',
    italian: 'Darsi appuntamento',
    italianPreposition: 'per',
    example: 'Hemos quedado a las seis para tomar café.',
    translation: 'Ci siamo dati appuntamento per le sei per un caffè.',
    note: 'Para horas o citas fijas usamos siempre A.'
  },

  // CATEGORÍA: DE (Contraste principal: IT usa 'da' o 'Ø')
  {
    id: 'de-1',
    spanish: 'Depender',
    preposition: 'de',
    italian: 'Dipendere',
    italianPreposition: 'da',
    example: 'Todo depende de tu decisión final.',
    translation: 'Tutto dipende dalla tua decisione finale.',
    note: 'Error clásico: Depender DE (ES) vs Dipendere DA (IT).'
  },
  {
    id: 'de-2',
    spanish: 'Despedirse',
    preposition: 'de',
    italian: 'Congedarsi / Salutare',
    italianPreposition: 'da',
    example: 'Se despidió de todos antes de irse.',
    translation: 'Si è congedato da tutti prima di andarsene.',
    note: 'Contraste: Despedirse DE (ES) vs Congedarsi DA (IT).'
  },
  {
    id: 'de-3',
    spanish: 'Alejarse',
    preposition: 'de',
    italian: 'Allontanarsi',
    italianPreposition: 'da',
    example: 'Debes alejarte de las malas influencias.',
    translation: 'Devi allontanarti dalle cattive influenze.',
    note: 'Contraste: Alejarse DE (ES) vs Allontanarsi DA (IT).'
  },
  {
    id: 'de-4',
    spanish: 'Disfrutar',
    preposition: 'de',
    italian: 'Godersi',
    italianPreposition: 'Ø',
    example: 'Disfruta de tus vacaciones en la playa.',
    translation: 'Goditi le tue vacanze in spiaggia.',
    note: 'En español usamos DE para el objeto del disfrute, en italiano es directo.'
  },

  // CATEGORÍA: EN (Contraste principal: IT usa 'a' o 'di')
  {
    id: 'en-1',
    spanish: 'Pensar',
    preposition: 'en',
    italian: 'Pensare',
    italianPreposition: 'a',
    example: 'No dejo de pensar en el viaje.',
    translation: 'Non smetto di pensare al viaggio.',
    note: 'Diferencia vital: Pensar EN (ES) vs Pensare A (IT).'
  },
  {
    id: 'en-2',
    spanish: 'Fijarse',
    preposition: 'en',
    italian: 'Fare caso',
    italianPreposition: 'a',
    example: '¿Te has fijado en su nuevo corte de pelo?',
    translation: 'Hai fatto caso al suo nuovo taglio di capelli?',
    note: 'Contraste: Fijarse EN (ES) vs Fare caso A (IT).'
  },
  {
    id: 'en-3',
    spanish: 'Confiar',
    preposition: 'en',
    italian: 'Fidarsi',
    italianPreposition: 'di',
    example: 'Confío en que todo saldrá bien.',
    translation: 'Confido (mi fido) che tutto andrà bene.',
    note: 'Contraste: Confiar EN (ES) vs Fidarsi DI (IT).'
  },
  {
    id: 'en-4',
    spanish: 'Participar',
    preposition: 'en',
    italian: 'Partecipare',
    italianPreposition: 'a',
    example: 'Marta participa en un concurso de talentos.',
    translation: 'Marta partecipa a un concorso per talenti.',
    note: 'Contraste: Participar EN (ES) vs Partecipare A (IT).'
  },
  {
    id: 'en-5',
    spanish: 'Tardar',
    preposition: 'en',
    italian: 'Metterci',
    italianPreposition: 'a',
    example: 'Tardó dos horas en terminar el informe.',
    translation: 'Ci ha messo due ore a finire il rapporto.',
    note: 'Estructura: Tardar + tiempo + EN + infinitivo.'
  },

  // CATEGORÍA: CON (Contraste principal: IT usa 'Ø', 'su' o 'di')
  {
    id: 'con-1',
    spanish: 'Soñar',
    preposition: 'con',
    italian: 'Sognare',
    italianPreposition: 'Ø / di',
    example: 'Anoche soñé con un elefante azul.',
    translation: 'Ieri notte ho sognato un elefante blu.',
    note: 'Contraste: Soñar CON (ES) vs Sognare Ø (IT).'
  },
  {
    id: 'con-2',
    spanish: 'Contar',
    preposition: 'con',
    italian: 'Contare',
    italianPreposition: 'su',
    example: 'Puedes contar con mi ayuda.',
    translation: 'Puoi contare sul mio aiuto.',
    note: 'Contraste: Contar CON (ES) vs Contare SU (IT).'
  },
  {
    id: 'con-3',
    spanish: 'Conformarse',
    preposition: 'con',
    italian: 'Accontentarsi',
    italianPreposition: 'di',
    example: 'No me conformo con una respuesta simple.',
    translation: 'Non mi accontento di una risposta semplice.',
    note: 'Contraste: Conformarse CON (ES) vs Accontentarsi DI (IT).'
  },
  {
    id: 'con-4',
    spanish: 'Bastar',
    preposition: 'con',
    italian: 'Bastare',
    italianPreposition: 'Ø',
    example: 'Basta con pulsar este botón.',
    translation: 'Basta premere questo pulsante.',
    note: 'Contraste: Bastar CON (ES) vs Bastare Ø (IT).'
  },

  // CATEGORÍA: POR (Contraste principal: IT usa 'a' o 'di')
  {
    id: 'por-1',
    spanish: 'Interesarse',
    preposition: 'por',
    italian: 'Interessarsi',
    italianPreposition: 'a',
    example: 'Se interesa por la historia antigua.',
    translation: 'Si interessa alla storia antica.',
    note: 'Contraste: Interesarse POR (ES) vs Interessarsi A (IT).'
  },
  {
    id: 'por-2',
    spanish: 'Preguntar',
    preposition: 'por',
    italian: 'Chiedere',
    italianPreposition: 'di',
    example: 'Han preguntado por ti en la oficina.',
    translation: 'Hanno chiesto di te in ufficio.',
    note: 'Preguntar POR alguien (ES) vs Chiedere DI qualcuno (IT).'
  },
  {
    id: 'por-3',
    spanish: 'Brindar',
    preposition: 'por',
    italian: 'Brindare',
    italianPreposition: 'a',
    example: 'Brindamos por el éxito del proyecto.',
    translation: 'Brindiamo al successo del progetto.',
    note: 'Contraste: Brindar POR (ES) vs Brindare A (IT).'
  },

  // CATEGORÍA: PARA (Contraste principal: IT usa 'a')
  {
    id: 'para-1',
    spanish: 'Servir',
    preposition: 'para',
    italian: 'Servire',
    italianPreposition: 'a',
    example: 'Esta herramienta sirve para cortar madera.',
    translation: 'Questo strumento serve a tagliare il legno.',
    note: 'Finalidad: PARA (ES) vs A (IT).'
  },
  {
    id: 'para-2',
    spanish: 'Habilitar',
    preposition: 'para',
    italian: 'Abilitare',
    italianPreposition: 'a',
    example: 'El título habilita para la enseñanza.',
    translation: 'Il titolo abilita all\'insegnamento.',
    note: 'Contraste: Habilitar PARA (ES) vs Abilitare A (IT).'
  }
];
