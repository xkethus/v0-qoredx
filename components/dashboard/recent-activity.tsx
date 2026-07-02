import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const recentActivities = [
  {
    id: 1,
    user: {
      name: "Sophia Chen",
      avatar: "/diverse-student-studying.png",
      initials: "SC",
    },
    action: "completó",
    item: "Fundamentos de la Mecánica Cuántica",
    time: "hace 5 minutos",
    score: 92,
  },
  {
    id: 2,
    user: {
      name: "Marcus Johnson",
      avatar: "/diverse-students-studying.png",
      initials: "MJ",
    },
    action: "comenzó",
    item: "Ecuación de Schrödinger",
    time: "hace 12 minutos",
    score: null,
  },
  {
    id: 3,
    user: {
      name: "Aisha Patel",
      avatar: "/diverse-students-studying.png",
      initials: "AP",
    },
    action: "envió respuesta a",
    item: "Entrelazamiento Cuántico",
    time: "hace 25 minutos",
    score: 85,
  },
  {
    id: 4,
    user: {
      name: "Leo Kim",
      avatar: "/diverse-group-studying.png",
      initials: "LK",
    },
    action: "revisó",
    item: "Computación Cuántica",
    time: "hace 1 hora",
    score: null,
  },
  {
    id: 5,
    user: {
      name: "Elena Rodriguez",
      avatar: "/student5-artwork.png",
      initials: "ER",
    },
    action: "completó",
    item: "Sistema Solar",
    time: "hace 2 horas",
    score: 78,
  },
]

export function RecentActivity() {
  return (
    <div className="space-y-8">
      {recentActivities.map((activity) => (
        <div key={activity.id} className="flex items-center">
          <Avatar className="h-9 w-9 border border-purple-900/50">
            <AvatarImage src={activity.user.avatar || "/placeholder.svg"} alt={activity.user.name} />
            <AvatarFallback className="bg-purple-950/50 text-purple-300">{activity.user.initials}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
              <span className="text-purple-300">{activity.user.name}</span>{" "}
              <span className="text-muted-foreground">{activity.action}</span>{" "}
              <span className="text-cyan-300">{activity.item}</span>
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              {activity.time}
              {activity.score !== null && (
                <span className="inline-flex items-center rounded-full border border-green-900/50 bg-green-900/20 px-2 py-0.5 text-xs font-medium text-green-300">
                  {activity.score}%
                </span>
              )}
            </p>
          </div>
          <div className="ml-auto font-medium"></div>
        </div>
      ))}
    </div>
  )
}
