import { ComponentExample } from "@/components/component-example";
import { TooltipProvider } from "@/components/ui/tooltip";

export function App() {
  return (
    <TooltipProvider>
      <ComponentExample />
    </TooltipProvider>
  )
}

export default App;