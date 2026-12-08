import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate, useSearch } from "@tanstack/react-router";
import TodoList from "./todo-list";
import { TodosChart } from "./todos-charts";
import TodoInsights from "./todos-insights";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TodoTabs() {
  const navigate = useNavigate({ from: "/todos" });
  const search = useSearch({ from: "/_protected/todos" });
  const currentTab = search.tab || "todos";

  const handleTabChange = (value: string) => {
    navigate({
      search: (prev) => ({ ...prev, tab: value }),
      replace: true,
    });
  };

  return (
    <div className="lg:hidden p-3 overflow-hidden">
      <Tabs value={currentTab} onValueChange={handleTabChange}>
        <TabsList className="w-full">
          <TabsTrigger value="todos">Todos</TabsTrigger>
          <TabsTrigger value="archived">Archived</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>
        <TabsContent value="todos">
          <TodoList />
        </TabsContent>
        <TabsContent value="archived">
          <ScrollArea className="h-[calc(100vh-7.8rem)]">
            <TodoList view="archived" />
          </ScrollArea>
        </TabsContent>
        <TabsContent value="insights">
          <ScrollArea className="h-[calc(100vh-7.8rem)]">
            <TodoInsights />
            <TodosChart />
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
