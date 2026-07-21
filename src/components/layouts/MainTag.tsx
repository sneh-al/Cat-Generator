const MainTag = ({ className, children, }: { className?: string, children: React.ReactNode, isCenter?: boolean }) => {
    return (
        <main
            style={{ viewTransitionName: 'main-content', contain: 'layout' }}
            className={`min-h-screen lg:max-w-2xl w-full mx-auto  px-3 md:px-6 py-8 space-y-8  pb-20 ${className}`}>
            {children}
        </main>
    )
}

export default MainTag