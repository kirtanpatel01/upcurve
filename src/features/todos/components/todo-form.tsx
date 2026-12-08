"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { formSchema } from "../utils/validations";
import { TodoFormValues } from "../utils/types";
import { useTodoStore } from "./todo-store-provider";
import { addTodoFn } from "@/src/server/todos";
import { ArrowUp, Plus } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

export default function TodoForm() {
  const addTodoToStore = useTodoStore((state) => state.addTodoToStore);

  const form = useForm({
    defaultValues: {
      title: "",
    } as TodoFormValues,
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const res = await addTodoFn({ data: value });
        if (res.success && res.data) {
          addTodoToStore(res.data);
          form.reset();
        } else {
          toast.error(res.message || "Failed to add todo");
        }
      } catch {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="relative"
    >
      <form.Field name="title">
        {(field) => (
          <div className="relative flex items-center gap-2">
            <div className="relative flex flex-1 items-center">
              <Plus
                className="pointer-events-none absolute left-3.5 text-muted-foreground"
                size={18}
              />
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Add what's next..."
                className="h-11 rounded-full bg-muted/50 border-border/50 pl-10 pr-4 text-sm focus-visible:ring-1 focus-visible:ring-primary/30 transition-all"
                autoComplete="off"
              />
            </div>

            <form.Subscribe
              selector={(state) =>
                [state.isSubmitting, state.values.title] as const
              }
            >
              {([isSubmitting, title]) => (
                <Button
                  type="submit"
                  size="icon"
                  disabled={isSubmitting || !title.trim()}
                  aria-label="Add task"
                  className="h-11 w-11 shrink-0 rounded-full shadow-xs"
                >
                  {isSubmitting ? <Spinner /> : <ArrowUp className="h-4 w-4" />}
                </Button>
              )}
            </form.Subscribe>
          </div>
        )}
      </form.Field>
    </form>
  );
}
