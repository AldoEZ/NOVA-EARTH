import { useState } from "react";
import {
  Trophy,
  Star,
  Droplet,
  CheckCircle,
  Lock,
  TrendingUp,
} from "lucide-react";
import { mockChallenges, mockUserProgress } from "@/data/mock-data";
import { Challenge } from "@/types/water-action";
import { Card } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { toast } from "sonner";

const badgeInfo: Record<
  string,
  { icon: typeof Trophy; label: string; color: string }
> = {
  "first-report": { icon: Star, label: "Primer Reporte", color: "bg-blue-500" },
  "community-hero": {
    icon: Trophy,
    label: "Héroe Comunitario",
    color: "bg-yellow-500",
  },
};

export function RewardsPanel() {
  const [selectedTab, setSelectedTab] = useState<"challenges" | "progress">(
    "progress"
  );

  const handleCompleteChallenge = (challenge: Challenge) => {
    if (challenge.completed) return;

    toast.success(
      <div>
        <p className="font-semibold">¡Reto completado!</p>
        <p className="text-sm">Ganaste {challenge.points} puntos</p>
      </div>
    );
  };

  const activeChallenges = mockChallenges.filter((c) => !c.completed);
  const completedChallenges = mockChallenges.filter((c) => c.completed);

  const progressToNextLevel = (mockUserProgress.totalPoints % 500) / 5;

  return (
    <div className="max-w-8xl mx-auto px-4">
      {/* Top Cards */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-30">
        <Card className="w-80 h-39 p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <Star className="w-8 h-8" />
            <span className="text-3xl font-bold">
              {mockUserProgress.totalPoints}
            </span>
          </div>
          <p className="text-blue-100">Puntos totales</p>
        </Card>

        <Card className="w-80 p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between mb-2">
            <Trophy className="w-8 h-8" />
            <span className="text-3xl font-bold">
              Nivel {mockUserProgress.level}
            </span>
          </div>
          <div className="mt-3">
            <Progress value={progressToNextLevel} className="h-2 bg-purple-300" />
            <p className="text-purple-100 text-xs mt-1">
              {500 - (mockUserProgress.totalPoints % 500)} puntos para nivel{" "}
              {mockUserProgress.level + 1}
            </p>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b mt-8">
        <button
          onClick={() => setSelectedTab("progress")}
          className={`px-4 py-2 font-semibold border-b-2 transition-colors ${
            selectedTab === "progress"
              ? "border-blue-500 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-900"
          }`}
        >
          Mi Progreso
        </button>
      </div>

      {/* Progress Tab */}
      <div className="space-y-6 mt-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="p-4 text-center h-full flex flex-col items-center justify-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {mockUserProgress.reportsSubmitted}
            </div>
            <p className="text-sm text-gray-600">Reportes enviados</p>
          </Card>

          <Card className="p-4 text-center h-full flex flex-col items-center justify-center">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {mockUserProgress.reportsVerified}
            </div>
            <p className="text-sm text-gray-600">Reportes verificados</p>
          </Card>

          <Card className="p-4 text-center h-full flex flex-col items-center justify-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {mockUserProgress.badges.filter((b) => badgeInfo[b]).length}
            </div>
            <p className="text-sm text-gray-600">Insignias ganadas</p>
          </Card>
        </div>

        {/* Badges */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Mis Insignias
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex items-center justify-center">
            {mockUserProgress.badges
              .filter((badgeId) => badgeInfo[badgeId])
              .map((badgeId) => {
                const badge = badgeInfo[badgeId];
                const Icon = badge.icon;

                return (
                  <div
                    key={badgeId}
                    className="flex flex-col items-center gap-2 p-4 rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 justify"
                  >
                    <div
                      className={`w-16 h-16 rounded-full ${badge.color} flex items-center justify-center text-white`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <p className="text-xs font-semibold text-center">
                      {badge.label}
                    </p>
                  </div>
                );
              })}

            {/* Locked badge */}
            <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-gray-100 opacity-50">
              <div className="w-16 h-16 rounded-full bg-gray-400 flex items-center justify-center text-white">
                <Lock className="w-8 h-8" />
              </div>
              <p className="text-xs font-semibold text-center text-gray-500">
                Bloqueada
              </p>
            </div>
          </div>
        </Card>

        {/* Level Progress */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Progreso de Nivel
          </h3>

          <div className="space-y-4">
            {[1, 2, 3, 4, 5, 6].map((level) => {
              const isCompleted = level <= mockUserProgress.level;
              const isCurrent = level === mockUserProgress.level;
              const isNext = level === mockUserProgress.level + 1;

              return (
                <div
                  key={level}
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    isCompleted ? "bg-blue-50" : "bg-gray-50"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      isCompleted
                        ? "bg-blue-600 text-white"
                        : isNext
                        ? "bg-gray-300 text-gray-700"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      level
                    )}
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-sm">
                      Nivel {level}
                      {isCurrent && (
                        <span className="text-blue-600 ml-2">(Actual)</span>
                      )}
                      {isNext && (
                        <span className="text-gray-500 ml-2">(Siguiente)</span>
                      )}
                    </p>

                    <p className="text-xs text-gray-600">
                      {level * 500} puntos{" "}
                      {!isCompleted &&
                        `(Faltan ${
                          level * 500 - mockUserProgress.totalPoints
                        })`}
                    </p>
                  </div>

                  {isCompleted && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Activity Summary */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Resumen de Actividad</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Reportes este mes</span>
              </div>
              <span className="font-semibold">8 reportes</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
  