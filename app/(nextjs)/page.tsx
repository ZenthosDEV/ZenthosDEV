import BookUpdate from '../components/BookUpdate'
import Hero from '../components/Hero'
import News from '../components/News'
import Subscribe from '../components/Subscribe'

const page = () => {
  return (
    <main className='flex flex-col gap-y-6 md:gap-y-10 pb-6'>
      <Hero/>
      <News/>
      <BookUpdate/>
      <Subscribe/>
    </main>
  )
}

export default page
