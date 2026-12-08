import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useNavigate, useSearch } from "@tanstack/react-router";
import ExerciseDashboard from "./exercise-dashboard";

export default function ExerciseTabs() {
  const navigate = useNavigate({ from: "/exercise" });
  const search = useSearch({ from: "/_protected/exercise" });
  const rawTab = search.tab;
  const currentTab = (!rawTab || rawTab === "exercises") ? "activity" : rawTab;

  const handleTabChange = (value: string) => {
    navigate({
      search: (prev) => ({ ...prev, tab: value }),
      replace: true,
    });
  };

  return (
    <Tabs 
      value={currentTab}  
      onValueChange={handleTabChange} 
      className="p-3 w-full"
    >
      <TabsList className="w-full">
        <TabsTrigger value="activity" className="flex-1">Activity</TabsTrigger>
        <TabsTrigger value="insights" className="flex-1">Insights</TabsTrigger>
      </TabsList>
      
      <TabsContent value="activity">
        <ExerciseDashboard view="activity" />
      </TabsContent>
      
      <TabsContent value="insights">
        <ExerciseDashboard view="insights" />
      </TabsContent>
    </Tabs>
  );
}
