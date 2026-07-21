import { Link, useMatches } from "@tanstack/react-router"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "#/components/ui/breadcrumb"

export function BreadcrumbDemo() {
    const matches = useMatches()

    // Build breadcrumb items from all path segments
    const breadcrumbItems: Array<{ pathname: string; displayName: string; isLast: boolean }> = []

    matches.forEach((match) => {
        if (match.pathname === "/") return

        const pathSegments = match.pathname.split("/").filter(Boolean)
        let currentPath = ""

        pathSegments.forEach((segment, index) => {
            currentPath += `/${segment}`

            // Format the segment name (capitalize first letter, replace hyphens with spaces)
            const formatSegmentName = (seg: string) => {
                return seg
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")
            }

            // Handle dynamic routes (segments starting with $)
            const displayName = segment.startsWith("$")
                ? formatSegmentName(segment.slice(1))
                : formatSegmentName(segment)

            // Check if this is the last segment of the last match
            const isLastMatch = match === matches[matches.length - 1]
            const isLastSegment = index === pathSegments.length - 1
            const isLast = isLastMatch && isLastSegment

            // Avoid duplicates by checking if this path already exists
            if (!breadcrumbItems.find((item) => item.pathname === currentPath)) {
                breadcrumbItems.push({
                    pathname: currentPath,
                    displayName,
                    isLast,
                })
            }
        })
    })

    return (
        <Breadcrumb className="">
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link to="/">Home</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {breadcrumbItems.length > 0 && <BreadcrumbSeparator />}
                {breadcrumbItems.map((item) => (
                    <BreadcrumbItem key={item.pathname}>
                        {item.isLast ? (
                            <BreadcrumbPage>{item.displayName}</BreadcrumbPage>
                        ) : (
                            <>
                                <BreadcrumbLink asChild>
                                    <Link to={item.pathname}>{item.displayName}</Link>
                                </BreadcrumbLink>
                                <BreadcrumbSeparator />
                            </>
                        )}
                    </BreadcrumbItem>
                ))}
            </BreadcrumbList>
        </Breadcrumb>
    )
}
