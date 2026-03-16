import HeroSection from '@/components/sections/HeroSection'
import AssociationIntro from '@/components/sections/AssociationIntro'
import LatestActivities from '@/components/sections/LatestActivities'
import DawahSection from '@/components/sections/DawahSection'
import EducationSection from '@/components/sections/EducationSection'
import BookSummariesSection from '@/components/sections/BookSummariesSection'
import MediaSection from '@/components/sections/MediaSection'
import NewsletterSection from '@/components/sections/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AssociationIntro />
      <LatestActivities />
      <DawahSection />
      <EducationSection />
      <BookSummariesSection />
      <MediaSection />
      <NewsletterSection />
    </>
  )
}
