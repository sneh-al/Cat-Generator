import { createFileRoute } from '@tanstack/react-router'
import { Activity, BadgeCheck, Brain, BriefcaseMedical, Dumbbell, Earth, Globe, Handshake, Heart, Hospital, PawPrint, PersonStanding, Scissors, StretchHorizontal, Users, Watch } from 'lucide-react';
import CatBreedImage from '#/components/CatBreedImage'
import MainTag from '#/components/layouts/MainTag'
import { Badge } from '#/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Progress } from '#/components/ui/progress';
import { getCatBreedById } from '#/lib/catApi/queries'

export const Route = createFileRoute('/breeds/$breedId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const data = await getCatBreedById({ data: params.breedId });
    return data;
  },

  head: ({ loaderData }) => ({
    meta: [
      {
        title: `Purrpix | Cat Breed - ${loaderData.name}`,
      },
      {
        name: "description",
        content: loaderData.description,
      },
    ],
  }),
})

function RouteComponent() {
  const breed = Route.useLoaderData()
  const breedMainInfo = [
    {
      title: "Origin",
      value: breed.origin,
      icon: Earth
    },

    {
      icon: Hospital,
      title: "Life Span",
      value: breed.life_span
    },
    {
      icon: Dumbbell,
      title: "Weight",
      value: `${breed.weight.metric} kg`
    },
  ]
  const breedInfo = [

    {
      icon: Activity,
      title: "Energy Level",
      value: breed.energy_level
    },
    {
      icon: Brain,
      title: "Intelligence",
      value: breed.intelligence
    },
    {
      icon: Heart,
      title: "Affection Level",
      value: breed.affection_level
    },
    {
      icon: Users,
      title: "Child Friendly",
      value: breed.child_friendly
    },
    {
      icon: PawPrint,
      title: "Dog Friendly",
      value: breed.dog_friendly
    },
    {
      icon: Globe,
      title: "Stranger Friendly",
      value: breed.stranger_friendly
    },
    {
      icon: Dumbbell,
      title: "Health Issues",
      value: breed.health_issues
    },
    {
      icon: Scissors,
      title: "Grooming",
      value: breed.grooming
    },
    {
      icon: Watch,
      title: "Shedding Level",
      value: breed.shedding_level
    },
    {
      icon: PersonStanding,
      title: "Social Needs",
      value: breed.social_needs
    },
    {
      icon: BriefcaseMedical,
      title: "Vocalisation",
      value: breed.vocalisation
    },
    {
      icon: Handshake,
      title: "Adaptability",
      value: breed.adaptability
    },
  ]

  return (
    <h1>
      <MainTag >
        <section>
          <div className="mb-8">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="text-primary hover:underline"
            >
              ←  Back to Breeds
            </button>
          </div>
          <CatBreedImage breed={breed} />

          <div className="space-y-4 mt-8">
            <h1 className="display-title text-5xl font-bold tracking-tight">
              {breed.name}
            </h1>

            <div className="flex flex-wrap gap-2">
              {breed.temperament.split(", ").map((item: string) => (
                <Badge
                  key={item}
                  variant="secondary"
                  className="text-sm py-1 px-3 bg-muted  "
                >
                  {item}
                </Badge>
              ))}
            </div>
            <p className=" text-lg">
              {breed.description}
            </p>
          </div>

          <div className='grid grid-cols-2 gap-3 mt-8'>
            {breedMainInfo.map(({ icon: Icon, title, value }) => (
              <Card className=" first:col-span-2" key={title}>
                <CardContent className=" space-y-2">
                  <div className="flex  items-start gap-2 text-muted-foreground">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="text-(--on-primary-fixed)">{title}</span>
                  </div>
                  <p className="text-2xl font-bold">{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className='text-3xl display-title'>Breed Characteristics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-6 gap-3 grid grid-cols-1    '>
                  {
                    breedInfo.map(({ icon: Icon, title, value }) => (
                      <div key={title}>
                        <div className="flex  items-start gap-2 mb-2 text-muted-foreground">
                          <Icon className="h-5 w-5 text-primary" />
                          <span className="text-(--on-primary-fixed)">{title}</span>
                          <span className=" font-bold ml-auto text-(--on-primary-fixed)">{value} / 5</span>
                        </div>
                        <Progress value={Number(value) * 20} className="h-3" />
                      </div>

                    ))
                  }
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 space-y-6">

            <h2 className="display-title text-3xl font-bold ">

              External Resources</h2>
            <div className="flex flex-wrap gap-3">

              {breed.wikipedia_url && <ExternalLink Icon={Globe} label="Wikipedia" href={breed.wikipedia_url} />}
              {breed.vetstreet_url && <ExternalLink Icon={StretchHorizontal} label="Vetstreet" href={breed.vetstreet_url} />}
              {breed.vcahospitals_url && <ExternalLink Icon={Hospital} label="VCA Hospitals" href={breed.vcahospitals_url} />}
              {breed.cfa_url && <ExternalLink Icon={PawPrint} label="CFA" href={breed.cfa_url} />}
            </div>
          </div>





        </section>
      </MainTag>
    </h1>
  )
}


const ExternalLink = ({ label, href, Icon }: { label: string, href: string, Icon: React.ComponentType<{ className?: string }> }) => {
  return (
    <Card className='backdrop-blur py-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl'>

      <CardContent className=''>
        <a href={href}
          target='_'
          className="text-primary flex gap-2 items-center flex-nowrap hover:underline">
          <Icon className="h-5 w-5 text-primary" />
          <span className='font-bold text-foreground'>
            {label}
          </span>
        </a>
      </CardContent>
    </Card>
  )
}