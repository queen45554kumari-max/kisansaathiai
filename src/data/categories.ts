import { ProblemCategory } from '../types';

export const PROBLEM_CATEGORIES: ProblemCategory[] = [
  {
    id: 'crop-issues',
    titleHi: '🌱 Fasal ki samasya',
    titleEn: 'Crop Problems',
    iconName: 'Sprout',
    descriptionHi: 'Pattiyan pili hona, vikas rukna ya fasal sukhna',
    color: 'emerald',
    suggestedQuestions: [
      {
        hi: 'Meri gehun ki fasal mein pattiyan pili pad rahi hain, kya karun?',
        en: 'The leaves in my wheat crop are turning yellow, what should I do?',
        hinglish: 'Meri gehun ki crop me leaves yellow ho rahi hain, kya upaay hai?'
      },
      {
        hi: 'Dhan ki baliyon mein daana nahi bhar raha hai, kya upaay hai?',
        en: 'Grains are not filling in the paddy panicles, what is the remedy?',
        hinglish: 'Dhan ki baali me grains nahi ban rahe, kya spray karein?'
      },
      {
        hi: 'Kapas ke paudhe me phool gir rahe hain, isko kaise rokein?',
        en: 'Cotton flowers are dropping off, how to prevent it?',
        hinglish: 'Cotton plants me flower drop ho raha hai, kaunsi dawai daalein?'
      }
    ]
  },
  {
    id: 'pests-diseases',
    titleHi: '🐛 Keede aur rog',
    titleEn: 'Pests & Diseases',
    iconName: 'Bug',
    descriptionHi: 'Fasal me keeda lagna, tana chhedak ya fafundi rog',
    color: 'amber',
    suggestedQuestions: [
      {
        hi: 'Tamatar ke paudhon mein tana chhedak keeda lag gaya hai, kaunsi dawai daalein?',
        en: 'Stem borer has attacked tomato plants, which pesticide should I spray?',
        hinglish: 'Tamatar me stem borer keede ka attack hai, kaunsa insecticide use karein?'
      },
      {
        hi: 'Sarson me maaho (aphids) ka prakop kaise rokein?',
        en: 'How to control aphid infestation in mustard?',
        hinglish: 'Mustard me maaho keede ko control karne ke liye kya spray karein?'
      },
      {
        hi: 'Mirch ki pattiyan mud rahi hain (murda rog), kya dawa spray karein?',
        en: 'Chili leaves are curling up, which treatment should be applied?',
        hinglish: 'Mirch me leaf curl virus dikh raha hai, kya solution hai?'
      }
    ]
  },
  {
    id: 'irrigation',
    titleHi: '💧 Sinchai (Irrigation)',
    titleEn: 'Irrigation & Water',
    iconName: 'Droplets',
    descriptionHi: 'Paani dene ka sahi samay aur boond-boond sinchai',
    color: 'blue',
    suggestedQuestions: [
      {
        hi: 'Gehun me pehli sinchai (CRI stage) kitne din baad karni chahiye?',
        en: 'When should the first irrigation be given to wheat after sowing?',
        hinglish: 'Wheat me first irrigation sowing ke kitne din baad karein?'
      },
      {
        hi: 'Drip irrigation (tapka sinchai) lagane par sarkari subsidy kaise milti hai?',
        en: 'How to get government subsidy for installing drip irrigation?',
        hinglish: 'Drip irrigation lagwane ke liye government subsidy kaise claim karein?'
      },
      {
        hi: 'Garmi ke mausam mein sabziyon ko kitne din par paani dena chahiye?',
        en: 'How often should vegetables be watered during peak summer?',
        hinglish: 'Summer season me vegetables ko kitne interval par pani dena chahiye?'
      }
    ]
  },
  {
    id: 'weather',
    titleHi: '🌦️ Mausam (Weather)',
    titleEn: 'Weather & Rain Alerts',
    iconName: 'CloudRain',
    descriptionHi: 'Agle kuch dino ki barish, hawa aur spray ka sahi samay',
    color: 'sky',
    suggestedQuestions: [
      {
        hi: 'Kya agle 3 dino me barish ki sambhavna hai, dawai ka spray karun ya nahi?',
        en: 'Is rain expected in the next 3 days, should I spray medicine or wait?',
        hinglish: 'Agle 3 days me rain alert hai kya? Dawai spray kar sakte hain?'
      },
      {
        hi: 'Pala (frost) padne se aaloo aur sabzi ki fasal ko kaise bachayein?',
        en: 'How to protect potato and vegetable crops from frost damage?',
        hinglish: 'Frost aur thand se potato crop ko protect karne ke tips?'
      },
      {
        hi: 'Tez hawa ke dauran fasal girne se bachane ke liye kya karein?',
        en: 'What precautions should be taken to prevent crop lodging during high winds?',
        hinglish: 'Heavy winds me crop falling se bachane ke liye kya upaay hain?'
      }
    ]
  },
  {
    id: 'seeds-fertilizer',
    titleHi: '🌾 Beej aur khaad',
    titleEn: 'Seeds & Fertilizer',
    iconName: 'Wheat',
    descriptionHi: 'Urea, DAP, NPK ki sahi matra aur beej upchar',
    color: 'orange',
    suggestedQuestions: [
      {
        hi: 'Ek acre makka (corn) mein kitna Urea aur DAP dalna chahiye?',
        en: 'What is the recommended dose of Urea and DAP per acre of corn?',
        hinglish: 'Per acre maize me kitna DAP aur Urea dosage dalna sahi hai?'
      },
      {
        hi: 'Beej upchar (seed treatment) karne ka aasan tareeka kya hai?',
        en: 'What is the easy method and chemical for seed treatment before sowing?',
        hinglish: 'Sowing se pehle seed treatment kaise karte hain aur kaunsi dawa lagayein?'
      },
      {
        hi: 'Organic kheti ke liye Jeevamrit aur vermicompost kaise taiyar karein?',
        en: 'How to prepare Jeevamrit and vermicompost for organic farming?',
        hinglish: 'Ghar par Jeevamrit aur vermicompost banane ka tarika bataiye?'
      }
    ]
  },
  {
    id: 'market-mandi',
    titleHi: '💰 Bazaar aur fasal ki keemat',
    titleEn: 'Mandi Rates & MSP',
    iconName: 'TrendingUp',
    descriptionHi: 'Najdeeki mandi bhav, MSP aur bechne ka sahi samay',
    color: 'teal',
    suggestedQuestions: [
      {
        hi: 'Aaj ki najdeeki mandi mein gehun aur sarson ka kya bhav chal raha hai?',
        en: 'What are today’s market prices for wheat and mustard in the nearby mandi?',
        hinglish: 'Nearby mandi me wheat aur mustard ka current rate kya chal raha hai?'
      },
      {
        hi: 'Sarkari MSP par fasal bechne ke liye registration kaise karein?',
        en: 'How to register on the portal to sell crops at government MSP rates?',
        hinglish: 'Government MSP par fasal sell karne ke liye registration process kya hai?'
      },
      {
        hi: 'Pyaaj ko lambe samay tak bina sadan ke store kaise karein?',
        en: 'How to store onions for a longer duration to get better market prices?',
        hinglish: 'Onion ko store karne ka desi aur safe tareeka kya hai taaki daam badhe?'
      }
    ]
  }
];
