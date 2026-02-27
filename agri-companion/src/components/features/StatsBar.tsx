import { Leaf, TrendingUp, Users } from "lucide-react";

interface Stat {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
}

const stats: Stat[] = [
  {
    icon: <Leaf className="h-4 w-4" />,
    value: "12+",
    label: "Crop Types",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: <TrendingUp className="h-4 w-4" />,
    value: "₹2.5L",
    label: "Avg. Yield/Acre",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: <Users className="h-4 w-4" />,
    value: "50K+",
    label: "Active Farmers",
    color: "bg-success/10 text-success",
  },
];

export const StatsBar = () => {
  return (
    <section className="border-y border-border/50 bg-card/30">
      <div className="max-w-5xl mx-auto px-6 py-5">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <div className={`p-2 rounded-lg ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-lg sm:text-xl font-bold text-foreground">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
