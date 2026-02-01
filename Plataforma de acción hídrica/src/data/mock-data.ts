import { Report, ColoniaAlert, Challenge, ColoniaRanking, Product, UserProgress } from '@/types/water-action';

// Mock reports data for CDMX
export const mockReports: Report[] = [
  {
    id: '1',
    type: 'leak',
    title: 'Fuga en tubería principal',
    description: 'Gran fuga en la esquina, mucha agua desperdiciada',
    location: {
      lat: 19.4326,
      lng: -99.1332,
      address: 'Av. Insurgentes Sur 123',
      colonia: 'Roma Norte'
    },
    severity: 'critical',
    reportedBy: 'María G.',
    reportedAt: new Date('2026-01-31T10:30:00'),
    status: 'verified',
    upvotes: 24,
    estimatedLiters: 5000
  },
  {
    id: '2',
    type: 'no-water',
    title: 'Sin agua desde hace 12 horas',
    description: 'No hay agua en toda la cuadra, baja presión desde ayer',
    location: {
      lat: 19.4285,
      lng: -99.1277,
      address: 'Calle Orizaba 45',
      colonia: 'Roma Norte'
    },
    severity: 'high',
    reportedBy: 'Juan P.',
    reportedAt: new Date('2026-01-31T08:00:00'),
    status: 'in-progress',
    upvotes: 45
  },
  {
    id: '3',
    type: 'dirty-water',
    title: 'Agua sale café',
    description: 'Sale agua con color marrón desde esta mañana',
    location: {
      lat: 19.4204,
      lng: -99.1530,
      address: 'Av. Chapultepec 234',
      colonia: 'Condesa'
    },
    severity: 'medium',
    reportedBy: 'Ana L.',
    reportedAt: new Date('2026-01-31T07:15:00'),
    status: 'pending',
    upvotes: 12
  },
  {
    id: '4',
    type: 'sewer',
    title: 'Coladera tapada - riesgo de inundación',
    description: 'Coladera completamente obstruida, se acumula agua',
    location: {
      lat: 19.4150,
      lng: -99.1700,
      address: 'Calle Amsterdam 67',
      colonia: 'Condesa'
    },
    severity: 'high',
    reportedBy: 'Carlos M.',
    reportedAt: new Date('2026-01-30T16:45:00'),
    status: 'verified',
    upvotes: 31
  },
  {
    id: '5',
    type: 'waste',
    title: 'Negocio lavando banqueta con manguera',
    description: 'Uso excesivo de agua para limpiar la banqueta',
    location: {
      lat: 19.4367,
      lng: -99.1404,
      address: 'Calle Álvaro Obregón 189',
      colonia: 'Roma Norte'
    },
    severity: 'low',
    reportedBy: 'Laura S.',
    reportedAt: new Date('2026-01-30T14:20:00'),
    status: 'pending',
    upvotes: 8
  },
  {
    id: '6',
    type: 'leak',
    title: 'Fuga pequeña en banqueta',
    description: 'Goteo constante en la acera',
    location: {
      lat: 19.4240,
      lng: -99.1580,
      address: 'Calle Tamaulipas 123',
      colonia: 'Condesa'
    },
    severity: 'low',
    reportedBy: 'Pedro R.',
    reportedAt: new Date('2026-01-29T11:00:00'),
    status: 'resolved',
    upvotes: 15,
    estimatedLiters: 500
  }
];

// Mock colonia alerts
export const mockColoniaAlerts: ColoniaAlert[] = [
  {
    colonia: 'Roma Norte',
    level: 'red',
    reason: 'Múltiples reportes de falta de agua + fuga crítica detectada',
    activeReports: 8,
    recommendations: [
      'Almacena agua de reserva',
      'Reduce consumo al mínimo',
      'Evita lavar ropa hoy',
      'Reporta si ves más fugas'
    ],
    lastUpdated: new Date('2026-02-01T08:00:00')
  },
  {
    colonia: 'Condesa',
    level: 'yellow',
    reason: 'Baja presión reportada + calidad del agua comprometida',
    activeReports: 4,
    recommendations: [
      'Vigila la calidad del agua',
      'Ten agua embotellada a la mano',
      'Reporta cambios en color u olor'
    ],
    lastUpdated: new Date('2026-02-01T07:30:00')
  },
  {
    colonia: 'Polanco',
    level: 'green',
    reason: 'Servicio normal',
    activeReports: 1,
    recommendations: [
      'Mantén tus hábitos de ahorro',
      'Reporta cualquier anomalía'
    ],
    lastUpdated: new Date('2026-02-01T06:00:00')
  },
  {
    colonia: 'Coyoacán',
    level: 'yellow',
    reason: 'Tandeo programado + baja precipitación',
    activeReports: 3,
    recommendations: [
      'Probable reducción de suministro esta semana',
      'Llena tinacos y cisternas',
      'Planifica tu consumo'
    ],
    lastUpdated: new Date('2026-02-01T05:00:00')
  }
];

// Mock challenges
export const mockChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Ducha de 5 minutos',
    description: 'Completa una ducha en menos de 5 minutos',
    points: 50,
    type: 'daily',
    completed: false,
    category: 'save'
  },
  {
    id: '2',
    title: 'Reporta una fuga',
    description: 'Ayuda a la comunidad reportando fugas',
    points: 100,
    type: 'daily',
    completed: true,
    category: 'report'
  },
  {
    id: '3',
    title: 'Reutiliza agua de lavadora',
    description: 'Usa el agua de la lavadora para limpieza',
    points: 75,
    type: 'weekly',
    completed: false,
    category: 'save'
  },
  {
    id: '4',
    title: 'Verifica tu WC',
    description: 'Revisa que tu WC no tenga fugas internas',
    points: 30,
    type: 'daily',
    completed: false,
    category: 'save'
  },
  {
    id: '5',
    title: 'Comparte un tip de ahorro',
    description: 'Educa a tu comunidad con un consejo',
    points: 40,
    type: 'weekly',
    completed: false,
    category: 'educate'
  },
  {
    id: '6',
    title: 'Lava carga completa',
    description: 'Solo usa la lavadora cuando esté llena',
    points: 60,
    type: 'daily',
    completed: false,
    category: 'save'
  }
];

// Mock user progress
export const mockUserProgress: UserProgress = {
  totalPoints: 1250,
  level: 5,
  reportsSubmitted: 8,
  reportsVerified: 6,
  litersRecovered: 3500,
  currentStreak: 7,
  badges: ['first-report', 'water-saver', 'community-hero', 'week-streak']
};

// Mock colonia rankings
export const mockColoniaRankings: ColoniaRanking[] = [
  {
    colonia: 'Coyoacán',
    litersRecovered: 45000,
    activeUsers: 234,
    reportsResolved: 67,
    rank: 1,
    trend: 'up'
  },
  {
    colonia: 'Polanco',
    litersRecovered: 38500,
    activeUsers: 189,
    reportsResolved: 54,
    rank: 2,
    trend: 'same'
  },
  {
    colonia: 'Roma Norte',
    litersRecovered: 35200,
    activeUsers: 312,
    reportsResolved: 71,
    rank: 3,
    trend: 'up'
  },
  {
    colonia: 'Condesa',
    litersRecovered: 31800,
    activeUsers: 267,
    reportsResolved: 58,
    rank: 4,
    trend: 'down'
  },
  {
    colonia: 'Del Valle',
    litersRecovered: 28400,
    activeUsers: 198,
    reportsResolved: 49,
    rank: 5,
    trend: 'same'
  }
];

// Mock products for marketplace
export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Aireador para llave',
    description: 'Reduce el consumo de agua hasta 50% sin perder presión',
    category: 'ahorro',
    price: 89,
    pointsPrice: 500,
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400',
    waterSavings: 'Ahorra hasta 6 litros/min'
  },
  {
    id: '2',
    name: 'Regadera ahorradora',
    description: 'Regadera de bajo flujo con tecnología de ahorro',
    category: 'ahorro',
    price: 350,
    pointsPrice: 2000,
    imageUrl: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400',
    waterSavings: 'Ahorra 40% vs regadera tradicional'
  },
  {
    id: '3',
    name: 'Tinaco 1100L',
    description: 'Tanque de almacenamiento resistente a rayos UV',
    category: 'almacenamiento',
    price: 2500,
    pointsPrice: 15000,
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400',
    waterSavings: 'Almacena para 3-4 días'
  },
  {
    id: '4',
    name: 'Sistema captación pluvial básico',
    description: 'Kit completo para captar agua de lluvia',
    category: 'captacion',
    price: 4500,
    pointsPrice: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1534237886190-ced735ca4b73?w=400',
    waterSavings: 'Captura hasta 80,000L/año'
  },
  {
    id: '5',
    name: 'Válvula de cierre rápido',
    description: 'Válvula automática para lavadora',
    category: 'ahorro',
    price: 280,
    pointsPrice: 1500,
    imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400',
    waterSavings: 'Previene fugas cuando no está en uso'
  }
];
