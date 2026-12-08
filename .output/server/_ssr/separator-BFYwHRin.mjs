import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as Root } from "../_libs/radix-ui__react-separator.mjs";
import { cn } from "./router-C25GLkzl.mjs";
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
export {
  Separator as S
};
