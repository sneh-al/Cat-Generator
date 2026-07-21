import { createFileRoute } from '@tanstack/react-router'
import { Breeds } from '#/components/Home/Breeds'
import Cat from '#/components/Home/Cat'
import Fact from '#/components/Home/Fact'
import MainTag from '#/components/layouts/MainTag'

export const Route = createFileRoute('/')({
  component: Home,

})

function Home() {

  return (
    <MainTag >


      <Fact />
      <Cat />
      <Breeds />

    </MainTag>
  )
}
