import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger 
} from "@/components/ui/tabs";
import HabitList from "./habit-list";
import ArchivedHabits from "./archived-habits";
import InsightsRadialChart from "./insights-radial-chart";
import InsightsAreaChart from "./insights-area-chart";
import { useNavigate, useSearch } from "@tanstack/react-router";

export default function HabitTabs() {
  const navigate = useNavigate({ from: "/habits" });
  const search = useSearch({ from: "/_protected/habits" });
  const currentTab = search.tab || "active";

  const handleTabChange = (value: string) => {
    navigate({
      search: (prev) => ({ ...prev, tab: value }),
      replace: true,
    });
  };

  return (
    <div className="block md:hidden p-3">
      <Tabs value={currentTab} onValueChange={handleTabChange}>
        <TabsList className="w-full">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          <HabitList />
        </TabsContent>
        <TabsContent value="archived">
          <ArchivedHabits />
        </TabsContent>
        <TabsContent value="insights" className="space-y-3">
          <InsightsRadialChart />
          <InsightsAreaChart />
        </TabsContent>
      </Tabs>
    </div>
  );
}
