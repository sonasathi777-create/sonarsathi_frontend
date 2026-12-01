import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiArrowRight, FiMapPin, FiGrid, FiUsers, FiPlus } from 'react-icons/fi'
import { HiOutlineBuildingStorefront } from 'react-icons/hi2'
import './seller-page.css'

const benefits = [
  { icon: FiGrid, title: 'A window into your collection', text: 'Let customers explore your designs, details, and craftsmanship before stepping inside.' },
  { icon: FiMapPin, title: 'Your neighbourhood, connected', text: 'Put your store on the map and help nearby jewellery lovers find their way to you.' },
  { icon: FiUsers, title: 'More meaningful store visits', text: 'Give customers a place to discover their favourites and get to know your shop.' },
]
const steps = [
  { title: 'Introduce your store', text: 'Start with your shop’s story, address, opening hours, and the people behind the counter.' },
  { title: 'Let your designs shine', text: 'Build a thoughtful collection with clear photographs and the details customers care about.' },
  { title: 'Make a local connection', text: 'Help customers discover your collection online and continue the conversation in your store.' },
]
export default function BecomeSeller() {
  return <div className="seller-page">
    <section className="container seller-intro">
      <div className="seller-kicker"><span /> FOR THE JEWELLERS BEHIND EVERY PRECIOUS MOMENT <span /></div>
      <h1>Your craft deserves<br />a little more <em>discovery.</em></h1>
      <p>You make the pieces. We help tell your story.<br />Bring your jewellery shop closer to the people around you.</p>
      <a className="button seller-primary" href="#seller-start">Find your place on SonaSathi <FiArrowUpRight /></a>
      <span className="seller-intro-note">Rooted in your neighbourhood. Ready to be discovered.</span>
    </section>

    <section className="container seller-editorial" aria-label="Your collection, your store, your story">
      <div className="seller-photo seller-photo-main"><img src="/images/jewellery-hero-banner.jpg" alt="Gold jewellery arranged on softly folded ivory silk" /><span className="seller-photo-caption">01 / YOUR CRAFT</span></div>
      <div className="seller-editorial-note"><span className="seller-note-icon"><HiOutlineBuildingStorefront aria-hidden="true" /></span><span className="seller-small-label">LOCAL ROOTS. NEW POSSIBILITIES.</span><h2>A familiar shop.<br /><em>A wider welcome.</em></h2><p>Your store is more than an address. It’s years of skill, familiar faces, and trust. Give that story a home online.</p><Link to="/shop/bowbazar-gold-house">See a sample storefront <FiArrowUpRight /></Link><span className="seller-note-foot">Made for independent jewellery shops</span></div>
      <div className="seller-photo seller-photo-detail"><img src="/earrings.jpg" alt="Blue gemstone earrings photographed on a green leaf" /><span className="seller-photo-caption">02 / YOUR COLLECTION</span></div>
    </section>

    <section className="container seller-benefit-row" aria-label="Why join SonaSathi">{benefits.map(({ icon: Icon, title, text }) => <article key={title}><Icon aria-hidden="true" /><h2>{title}</h2><p>{text}</p></article>)}</section>

    <section className="seller-process"><div className="container seller-process-layout"><div className="seller-process-heading"><span className="seller-small-label">FROM YOUR COUNTER TO THEIR SCREEN</span><h2>A small step online.<br /><em>A world of possibility.</em></h2><p>A thoughtful way to introduce your shop, while keeping the personal touch that makes it yours.</p><a href="#seller-start">Let’s get acquainted <FiArrowRight /></a></div><ol className="seller-steps">{steps.map((step, index) => <li key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol></div></section>

    <section className="container seller-start" id="seller-start"><div className="seller-start-card"><span className="seller-small-label">YOUR NEXT CHAPTER</span><h2>Good things begin<br />with <em>a connection.</em></h2><p>We’re creating a space for local jewellers.<br />Seller registration is coming soon. In the meantime, explore what your storefront could look like.</p><Link className="button seller-primary" to="/shop/bowbazar-gold-house">Explore a sample storefront <FiArrowUpRight /></Link><span className="seller-start-note">Sample stores and collections are illustrative.</span></div><div className="seller-faq"><span className="seller-small-label">A LITTLE CLARITY</span><h2>Before you begin.</h2>{[
      ['Who is SonaSathi for?', 'SonaSathi is being built for local jewellery shops that want to showcase their collections and connect with nearby customers.'],
      ['Can I register my shop today?', 'Seller registration is coming soon. You can explore the sample store profiles now to see how a collection, shop address, and store details could appear.'],
      ['Does SonaSathi replace my physical shop?', 'Your shop stays at the heart of the experience. The website helps customers discover your designs and find your store before visiting in person.'],
      ['Where can I see an example?', 'Use Explore a sample storefront to view a demonstration shop. Its products, prices, and booking experience are illustrative.'],
    ].map(([question, answer]) => <details key={question}><summary>{question}<FiPlus aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>
    <div className="container seller-customer-link">Here to find something precious? <Link to="/jewellery">Explore jewellery <FiArrowRight /></Link></div>
  </div>
}
