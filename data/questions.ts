
import { Question, QuestionCategory, QuestionType } from '../types';

const POOL: Question[] = [
  // --- SOCRATIC (Reflective & Deep Scenarios) ---
  {
    id: 'soc_1',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Kalo kamu bisa ngobrol sama versi 7 tahun dari diri kamu sekarang, apa satu hal yang bakal bikin dia kaget soal kamu?",
    helperText: "Is it how brave you are? Or maybe how tired you look?"
  },
  {
    id: 'soc_scenario_1',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Bayangin kamu lagi down banget dan butuh sandaran. Kalau ada yang nawarin bantuan, reaksi kamu gimana? Terus bedanya apa kalau ternyata gak ada yang peka sama sekali? Coba ceritain.",
    helperText: "Jujur aja soal perasaan kamu..."
  },
  {
    id: 'soc_scenario_2',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Coba inget waktu kamu gagal atau bikin salah. Lebih gampang mana: dimaafin orang lain atau maafin diri sendiri? Kenapa rasanya bisa beda gitu?",
  },
  {
    id: 'soc_2',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Apa satu kalimat 'jahat' yang sering kamu ucapin ke diri sendiri tanpa sadar?",
    helperText: "Let's be real, we can be our own biggest bully."
  },
  {
    id: 'soc_3',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.VISUAL,
    text: "Liat gambar lorong kosong ini. Apa yang kamu rasain?",
    imageUrl: "https://picsum.photos/id/10/600/400",
    helperText: "Takut ditinggal? Atau justru tenang karena sepi?"
  },
  {
    id: 'soc_scenario_3',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Soal validasi nih. Kalau usahamu dipuji orang, rasanya gimana? Terus kalau dicuekin padahal udah capek-capek, apa yang kamu rasain? Bedanya jauh gak?",
  },
  {
    id: 'soc_4',
    category: QuestionCategory.SOCRATIC,
    type: QuestionType.OPEN_ENDED,
    text: "Apa memori masa kecil yang sering muncul tiba-tiba (random) di kepala kamu akhir-akhir ini?",
  },

  // --- GROUNDING (Reality & Safety Scenarios) ---
  {
    id: 'gnd_1',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.OPEN_ENDED,
    text: "Situasinya nih, kamu lagi overwhelm banget sama tugas atau masalah yang ada. Kamu tim 'gas terus be strong' buat nahan rasa itu, atau kamu milih buat istirahat dulu? Kenapa milih itu?",
  },
  {
    id: 'gnd_2',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.OPEN_ENDED,
    text: "Deskripsikan 'rumah' bukan sebagai bangunan, tapi sebagai perasaan. Apa rasanya buat kamu sekarang?",
  },
  {
    id: 'gnd_3',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.VISUAL,
    text: "Bayangin kamu ada di tengah hutan ini. Suara apa yang kamu harapkan kamu denger?",
    imageUrl: "https://picsum.photos/id/28/600/400",
    helperText: "Suara burung (ramai) atau angin (sunyi)?"
  },
  {
    id: 'gnd_scenario_1',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.OPEN_ENDED,
    text: "Kalau hati lagi capek banget, biasanya kamu lari ke orang lain buat cerita, atau malah ngurung diri dan dipendam sendiri? Apa yang bikin kamu milih cara itu?",
  },
  {
    id: 'gnd_4',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.MULTIPLE_CHOICE,
    text: "Apa sinyal tubuh yang paling sering muncul kalo kamu lagi stress tapi denial?",
    options: ["Sakit kepala/Migrain", "Maag/Perut gak enak", "Dada sesak", "Bahu tegang", "Tidur gak nyenyak"]
  },
  {
    id: 'gnd_5',
    category: QuestionCategory.GROUNDING,
    type: QuestionType.OPEN_ENDED,
    text: "Coba tulis 3 hal kecil yang bikin kamu bersyukur hari ini, se-simple 'kopi enak' atau 'cuaca cerah'."
  },

  // --- AMU (Awareness & Understanding Scenarios) ---
  {
    id: 'amu_scenario_1',
    category: QuestionCategory.AMU,
    type: QuestionType.OPEN_ENDED,
    text: "Kalau lagi marah atau kecewa berat, kamu tipe yang meledak diluapin atau ditelen sendiri 'it is what it is'? Gimana rasanya di badan kamu pas ngelakuin itu?",
  },
  {
    id: 'amu_1',
    category: QuestionCategory.AMU,
    type: QuestionType.OPEN_ENDED,
    text: "Menurutmu, 'topeng' apa yang paling sering kamu pake di depan orang lain?",
    helperText: "Si lucu? Si kuat? Si gak peduli?"
  },
  {
    id: 'amu_2',
    category: QuestionCategory.AMU,
    type: QuestionType.VISUAL,
    text: "Liat langit luas ini. Apa harapan yang pengen kamu teriakkan ke sana?",
    imageUrl: "https://picsum.photos/id/54/600/400",
  },
  {
    id: 'amu_scenario_2',
    category: QuestionCategory.AMU,
    type: QuestionType.OPEN_ENDED,
    text: "Bayangin kamu punya kesempatan buat ngejar mimpi masa kecil kamu yang sempet terkubur. Bakal kamu ambil gak, atau mending direlain aja? Apa pertimbangannya?",
  },
  {
    id: 'amu_3',
    category: QuestionCategory.AMU,
    type: QuestionType.MULTIPLE_CHOICE,
    text: "Apa yang paling inner child kamu butuhin saat ini juga?",
    options: ["Dipuji 'kamu hebat'", "Dipuluk lama banget", "Diajak main/liburan", "Didengerin tanpa dihakimi"]
  },
  {
    id: 'amu_4',
    category: QuestionCategory.AMU,
    type: QuestionType.OPEN_ENDED,
    text: "Tulis surat singkat (satu kalimat aja) buat diri kamu di masa depan."
  }
];

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const getSessionQuestions = (): Question[] => {
  // Ensure we get a mix of scenarios and visuals
  const socratic = shuffleArray(POOL.filter(q => q.category === QuestionCategory.SOCRATIC)).slice(0, 4);
  const grounding = shuffleArray(POOL.filter(q => q.category === QuestionCategory.GROUNDING)).slice(0, 4);
  const amu = shuffleArray(POOL.filter(q => q.category === QuestionCategory.AMU)).slice(0, 4);

  return shuffleArray([...socratic, ...grounding, ...amu]);
};
