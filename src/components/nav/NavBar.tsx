import { Link } from "@tanstack/react-router"
import { House, Images, PawPrint } from "lucide-react"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "../ui/navigation-menu"



const menus = [{
  name: "Home",
  path: "/",
  icon: House

}, {
  name: "Explore",
  path: "/explore",
  icon: Images
},
{
  name: "Breeds",
  path: "/breeds",
  icon: PawPrint
}]


export function NavBar() {

  return (

    <NavigationMenu className="fixed bottom-0 w-full  md:max-w-max p-1  md:bottom-3 xl:bottom-6 md:left-1/2  md:-translate-x-1/2  border-0!    backdrop-blur  md:rounded-md island-shell  ">
      <NavigationMenuList>

        {
          menus.map(menu =>
            <NavigationMenuItem key={menu.path} className="rounded-full">
              <NavigationMenuLink asChild>
                <Link
                  activeProps={{
                    className: "bg-primary!"
                  }}
                  to={menu.path} className="flex gap-1 items-center flex-row     ">
                  <menu.icon className="size-6! text-foreground " />
                  <span className="text-foreground ">
                    {menu.name}
                  </span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>



          )
        }
      </NavigationMenuList>

    </NavigationMenu>

  )
}