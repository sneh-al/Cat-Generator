import { BreadcrumbDemo } from "./BreadCumbBar"

const Header = () => {
    return (
        <header className="p-3 md:p-6 border-b  w-full  transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">


            <a href="/" className="font-serif font-extrabold text-2xl!">PurrPix</a>



        </header>
    )
}

export default Header