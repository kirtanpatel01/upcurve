import { BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import ExerciseDashboard from "./exercise-dashboard";

export default function ExerciseInsightsDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 rounded-full text-xs"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          Insights
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Exercise Insights</DrawerTitle>
        </DrawerHeader>
        <ScrollArea className="max-h-[75vh] px-4 pb-6">
          <ExerciseDashboard view="insights" />
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
