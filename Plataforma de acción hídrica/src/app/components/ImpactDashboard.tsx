import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Droplet,
  Users,
  CheckCircle,
  Trophy,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { mockColoniaRankings } from "@/data/mock-data";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";

// Mock data for charts
const monthlyData = [
  { month: "Ago", liters: 28000, reports: 45 },
  { month: "Sep", liters: 35000, reports: 52 },
  { month: "Oct", liters: 42000, reports: 67 },
  { month: "Nov", liters: 48000, reports: 71 },
  { month: "Dic", liters: 52000, reports: 78 },
  { month: "Ene", liters: 58000, reports: 89 },
];

const weeklyData = [
  { day: "Lun", users: 120 },
  { day: "Mar", users: 145 },
  { day: "Mié", users: 167 },
  { day: "Jue", users: 189 },
  { day: "Vie", users: 201 },
  { day: "Sáb", users: 234 },
  { day: "Dom", users: 198 },
];

export function ImpactDashboard() {
  const totalLitersRecovered = mockColoniaRankings.reduce(
    (sum, c) => sum + c.litersRecovered,
    0
  );
  const totalActiveUsers = mockColoniaRankings.reduce(
    (sum, c) => sum + c.activeUsers,
    0
  );
  const totalReportsResolved = mockColoniaRankings.reduce(
    (sum, c) => sum + c.reportsResolved,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Impacto Comunitario</h2>
        <p className="text-gray-600">
          El poder de la acción colectiva en la Ciudad de México
        </p>
      </div>

      {/* Main Impact Stats */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl">
          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-10 h-10" />
              <div>
                <p className="text-green-100 text-sm">Usuarios activos</p>
                <p className="text-3xl font-bold">
                  {totalActiveUsers.toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-green-100 text-sm mt-2">
              <TrendingUp className="w-4 h-4" />
              <span>+234 esta semana</span>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-10 h-10" />
              <div>
                <p className="text-purple-100 text-sm">Reportes resueltos</p>
                <p className="text-3xl font-bold">{totalReportsResolved}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-purple-100 text-sm mt-2">
              <TrendingUp className="w-4 h-4" />
              <span>87% tasa de resolución</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Ranking de Colonias */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Ranking de Colonias
          </h3>
          <Badge variant="outline">Top 5</Badge>
        </div>
        <div className="space-y-3">
          {mockColoniaRankings.map((colonia) => (
            <div
              key={colonia.colonia}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all ${
                colonia.rank === 1
                  ? "bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-400"
                  : colonia.rank === 2
                  ? "bg-gray-50 border border-gray-300"
                  : colonia.rank === 3
                  ? "bg-orange-50 border border-orange-300"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              {/* Rank */}
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                  colonia.rank === 1
                    ? "bg-yellow-500 text-white"
                    : colonia.rank === 2
                    ? "bg-gray-400 text-white"
                    : colonia.rank === 3
                    ? "bg-orange-500 text-white"
                    : "bg-gray-300 text-gray-700"
                }`}
              >
                {colonia.rank === 1
                  ? "🏆"
                  : colonia.rank === 2
                  ? "🥈"
                  : colonia.rank === 3
                  ? "🥉"
                  : `#${colonia.rank}`}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold">{colonia.colonia}</h4>
                  {colonia.trend === "up" && (
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-100 text-green-700 border-green-300"
                    >
                      <ArrowUp className="w-3 h-3 mr-1" />
                      Subiendo
                    </Badge>
                  )}
                  {colonia.trend === "down" && (
                    <Badge
                      variant="outline"
                      className="text-xs bg-red-100 text-red-700 border-red-300"
                    >
                      <ArrowDown className="w-3 h-3 mr-1" />
                      Bajando
                    </Badge>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 text-xs">Litros recuperados</p>
                    <p className="font-semibold text-blue-600">
                      {(colonia.litersRecovered / 1000).toFixed(1)}k
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Usuarios activos</p>
                    <p className="font-semibold">{colonia.activeUsers}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Reportes resueltos</p>
                    <p className="font-semibold text-green-600">
                      {colonia.reportsResolved}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trend icon */}
              <div>
                {colonia.trend === "up" && (
                  <TrendingUp className="w-6 h-6 text-green-500" />
                )}
                {colonia.trend === "down" && (
                  <TrendingDown className="w-6 h-6 text-red-500" />
                )}
                {colonia.trend === "same" && (
                  <Minus className="w-6 h-6 text-gray-400" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">
            Progreso Mensual de Recuperación
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
                formatter={(value: number) => [
                  `${value.toLocaleString()} L`,
                  "Litros",
                ]}
              />
              <Bar dataKey="liters" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly Active Users */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">
            Usuarios Activos (Última Semana)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
                formatter={(value: number) => [`${value} usuarios`, "Activos"]}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: "#10b981", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Community Impact Stories */}
      <Card className="p-6">
        <h3 className="font-semibold mb-4">Historias de Impacto</h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                MG
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm mb-1">
                  María G. - Roma Norte
                </p>
                <p className="text-sm text-gray-700">
                  "Gracias a los reportes de la comunidad, se reparó la fuga de
                  mi calle en solo 2 días. Se recuperaron más de 5,000 litros de
                  agua."
                </p>
                <p className="text-xs text-gray-500 mt-2">Hace 3 días</p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                JP
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm mb-1">
                  Juan P. - Condesa
                </p>
                <p className="text-sm text-gray-700">
                  "Los retos de ahorro me ayudaron a reducir mi consumo en un
                  30%. ¡Y gané suficientes puntos para conseguir un aireador
                  gratis!"
                </p>
                <p className="text-xs text-gray-500 mt-2">Hace 5 días</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
