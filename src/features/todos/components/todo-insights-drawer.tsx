"use client";

import { BarChart2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import TodoInsights from "./todos-insights";
import { TodosChart } from "./todos-charts";

export default function TodoInsightsDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-9 gap-1.5 rounded-full px-3 text-xs font-medium"
        >
          <BarChart2 className="h-3.5 w-3.5" />
          <span>Insights</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Productivity Insights</DrawerTitle>
          <DrawerDescription>
            Your completion pace and daily momentum.
          </DrawerDescription>
        </DrawerHeader>
        <ScrollArea className="max-h-[70vh] px-4 pb-6">
          <div className="space-y-4">
            <TodoInsights />
            <TodosChart />
          </div>
        </ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
