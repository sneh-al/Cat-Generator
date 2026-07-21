import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import z from "zod";
import CatBreedImage from "#/components/CatBreedImage";
import MainTag from "#/components/layouts/MainTag";
import { Badge } from "#/components/ui/badge";
import { Card, CardContent } from "#/components/ui/card";
import { Input } from "#/components/ui/input";
import { Skeleton } from "#/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { type CatBreed, catBreedsOptions } from "#/lib/catApi/queries";


const breedSearchSchema = z.object({
  view: z.enum(["list", "grid"]).catch("grid"),

})
export const Route = createFileRoute("/breeds/")({
  component: RouteComponent,
  validateSearch: breedSearchSchema,
  head: () => ({
    meta: [
      {
        name: "description",
        content: "Explore different cat breeds with detailed information and images",
      },
      { title: 'Purrpix | Cat Breeds' },

    ],
  }),
});

function RouteComponent() {
  const navigate = useNavigate({ from: Route.fullPath })
  const searchParams = Route.useSearch()
  const { data: breeds = [], isPending } = useQuery(catBreedsOptions);

  const [search, setSearch] = useState("");

  const filteredBreeds = useMemo(() => {
    if (!search.trim()) return breeds;

    return breeds.filter((breed) =>
      breed.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [breeds, search]);

  return (
    <MainTag className="md:max-w-full!">
      <Tabs defaultValue={searchParams.view} className="space-y-6">

        <section className="space-y-6">
          <div className="space-y-2">
            <h1 className="display-title  text-5xl font-bold tracking-tight">
              Cat Breeds
            </h1>

            <p className="max-w-md ">
              Discover cat breeds from around the world and learn about their
              unique personalities.
            </p>
          </div>

          <div className="flex gap-4 md:items-center justify-between">
            <div className="flex gap-2 flex-col md:flex-row md:items-center w-full">
              <Input
                placeholder="Search breeds..."
                value={search}
                list="breeds"
                onChange={(e) => setSearch(e.target.value)}
                className="max-w-lg w-full"
              />
              <datalist id="breeds"> {breeds.map((breed) => (<option key={breed.id} value={breed.name} />))} </datalist>

              <div className="text-sm text-nowrap text-muted-foreground">
                {filteredBreeds.length} breed
                {filteredBreeds.length !== 1 && "s"}
              </div>
            </div>
            <TabsList>
              <TabsTrigger

                onClick={() => {
                  navigate({
                    search: (prev) => ({ ...prev, view: "grid" }),
                  })
                }} value="grid">Grid</TabsTrigger>
              <TabsTrigger
                onClick={() => {
                  navigate({
                    search: (prev) => ({ ...prev, view: "list" }),
                  })
                }}
                value="list">List</TabsTrigger>
            </TabsList>
          </div>

        </section>

        <AnimatePresence mode="wait">
          <TabsContent value="grid" asChild>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {isPending ? (
                <BreedGridSkeleton />
              ) : (
                <motion.ul
                  layout
                  className=" gap-6  columns-2 lg:columns-3 xl:columns-4"
                >
                  <AnimatePresence mode="popLayout">
                    {filteredBreeds.map((breed) => (
                      <BreedItem key={breed.id} breed={breed} />
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="list" asChild>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {isPending ? (
                <BreedListSkeleton />
              ) : (
                <motion.ul layout className="space-y-4 lg:max-w-2xl ">
                  <AnimatePresence mode="popLayout">
                    {filteredBreeds.map((breed) => (
                      <BreedItem key={breed.id} breed={breed} list />
                    ))}
                  </AnimatePresence>
                </motion.ul>
              )}
            </motion.div>
          </TabsContent>
        </AnimatePresence>
      </Tabs>

      {!isPending && filteredBreeds.length === 0 && (
        <div className="rounded-xl border-muted border border-dashed p-16 text-center">
          <h2 className="text-xl font-semibold text-destructive">No breeds found</h2>
          <p className=" text-muted-foreground">
            Try searching with another name.
          </p>
        </div>
      )}
    </MainTag>
  );
}

function BreedItem({
  breed,
  list = false,
}: {
  breed: CatBreed;
  list?: boolean;
}) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="break-inside-avoid w-full transition-all duration-300 row-auto"
    >
      <Link
        to="/breeds/$breedId"
        params={{ breedId: breed.id }}
        className="group block mb-3 w-full "
      >
        <Card
          className={`overflow-hidden w-full backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${list ? "md:flex-row" : ""
            }`}
        >

          <div className={list ? "hidden" : "transition-transform  duration-500 group-hover:scale-105"}>
            <CatBreedImage key={breed.id} breed={breed} />
          </div>

          <CardContent className="space-y-5 ">
            <h2
              style={{
                viewTransitionName: `cat-name-${breed.id}`,
                contain: 'layout' // Helps the browser map the boundary boxes accurately
              }}
              className="display-title text-3xl font-bold">
              {breed.name}
            </h2>
            {!list &&
              BreedTemperament(breed)}
          </CardContent>
        </Card>
      </Link>
    </motion.li>
  );
}

function BreedTemperament(breed: CatBreed) {
  return <div


    className="flex flex-wrap gap-2">
    {breed.temperament
      .split(", ")
      .slice(0, 6)
      .map((item) => (
        <Badge
          style={{
            viewTransitionName: `cat-temperament-${breed.id}-${item}`,
            contain: 'layout' // Helps the browser map the boundary boxes accurately
          }}
          key={item} className="bg-muted text-foreground">
          {item}
        </Badge>
      ))}
  </div>;
}

function BreedGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
        <Card key={`skeleton-grid-${i}`} className=" w-full animate-pulse rounded-xl" >
          <Skeleton className="h-96 w-full" />
          <CardContent className=" spacce-y-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-8 w-full" />
          </CardContent>

        </Card>
      ))}
    </div>
  );
}

function BreedListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 6 }).map((_, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
        <Card key={`skeleton-list-${index}`} className="h-60 animate-pulse rounded-xl" >

          <Skeleton className="h-12 w-full" />
        </Card>

      ))}
    </div>
  );
}
