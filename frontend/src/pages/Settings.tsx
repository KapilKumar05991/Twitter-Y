import { Switch } from "@/components/ui/switch"
import useTheme from "@/hooks/useTheme";

const Settings = () => {
  const { toggleTheme } = useTheme();
  return (
    <div className="w-full flex flex-col gap-2">
        <div className="font-bold text-xl px-12 py-4.5 border-b">Settings</div>
        <div className="flex px-4 py-2 justify-between ">
          <span>Dark Mode</span>
          <Switch onCheckedChange={toggleTheme}/>
        </div>

    </div>
  )
}

export default Settings