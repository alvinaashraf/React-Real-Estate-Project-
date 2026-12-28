import React, { useEffect, useState } from 'react'
import { landingPageStyles as s } from '../../assets/dummyStyles.js'
import NavBar from '../../components/common/Navbar.jsx';
import { HiCurrencyDollar, HiHome, HiLightningBolt, HiLocationMarker, HiMail, HiOfficeBuilding, HiPhone, HiSearch, HiShieldCheck, HiVideoCamera } from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import axios from 'axios';
import API_URL from '../../config.js';
import banner from '../../assets/bannerimage.png'
import PropertyCard from '../../components/common/propertyCard.jsx';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const LandingPage = () => {


  const navigate = useNavigate()
  const { user, token } = useAuth();
  const [properties, setProperties] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [propertyType, setPropertyType] = useState("Select Type")
  const [propertyCounts, setPropertyCounts] = useState({
    flat: 0,
    villa: 0,
    penthouse: 0,
    commercial: 0
  })
  const [wishlistedIds, setWishlistedIds] = useState([])

  useEffect(() => {
    fetchProperties()
    fetchCounts()
    if (user) {
      fetchWishList()
    }
  }, [user])


  const fetchWishList = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/wishlist`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      const wishlist = Array.isArray(res.data?.data) ? res.data.data : []
      setWishlistedIds(wishlist.filter((item) => item.property).map((item) => String(item.property._id)))
    } catch (error) {
      console.log(error, "Failed to fetch widhlist ")
    }
  }



  //  to remove from wishlist 

  const handleToggleWishlist = async (propertyId) => {
    try {
      const isWishlisted = wishlistedIds.includes(propertyId)
      if (isWishlisted) {
        await axios.delete(`${API_URL}/api/wishlist/${propertyId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        setWishlistedIds((prev) => prev.filter((id) => id !== propertyId))
      }
      else {
        await axios.post(`${API_URL}/api/wishlist/${propertyId}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setWishlistedIds((prev) => [...prev, propertyId])
      }
    } catch (error) {
      console.log(error, "Failed to toggle  widhlist ")
    }
  }


  // to fetch coount propetty 
  const fetchCounts = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/property/counts`)
      if (res.data.success) {
        setPropertyCounts(res.data.counts)
      }
    } catch (error) {
      console.log(error, "Failed fetching  counts ")
    }
  }



  //to fetch propertyes 

  const fetchProperties = async (search = "") => {
    try {
      setLoading(true)
      const res = await axios.get(`${API_URL}/api/property?city=${search}`)
      if (res.data.success) {
        setProperties(res.data.properties || res.data || [])
        setError(null)
      }
    } catch (error) {
      console.log(error, "Failed fetching  properties  ")
    }
    finally {
      setLoading(false)
    }
  }


  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams()
    if (searchTerm) params.append("city", searchTerm)
    if (propertyType !== "Select Type") params.append("type", propertyType)
    navigate(`/properties?${params.toString()}`)
  }


  const categories = [
    {
      name: "Modern Flats",
      count: propertyCounts.flat || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "flat",
    },
    {
      name: "Luxury Villas",
      count: propertyCounts.villa || 0,
      icon: <HiHome size={32} />,
      type: "villa",
    },
    {
      name: "Penthouse",
      count: propertyCounts.penthouse || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "penthouse",
    },
    {
      name: "Commercial",
      count: propertyCounts.commercial || 0,
      icon: <HiOfficeBuilding size={32} />,
      type: "commercial",
    },
  ];

  const features = [
    {
      title: "Verified Trust",
      desc: "Every listing is strictly audited for ownership, condition, and legality.",
      icon: <HiShieldCheck size={24} />,
    },
    {
      title: "Smart Search",
      desc: "Our AI-driven algorithms help you find the best matches based on preferences.",
      icon: <HiLightningBolt size={24} />,
    },
    {
      title: "Best Value",
      desc: "Direct-from-owner listings and zero-commission options to ensure competitive prices.",
      icon: <HiCurrencyDollar size={24} />,
    },
    {
      title: "Virtual Tours",
      desc: "High-definition 3D tours allow you to experience the property from home.",
      icon: <HiVideoCamera size={24} />,
    },
  ];



  return (

    <div className={s.bgMain}>

      <NavBar />

      {/* hero section  */}

      <section className={s.heroSection}>

        <div className={s.heroContent}>
          <span className={s.badge}>Trusted by 50,000+ owners </span>
          <h1 className={s.heroTitle}>
            find Your <span className={s.textGradient}>Perfect</span> Next Chapter
          </h1>
          <p className={s.heroSubtitle}>Experience the most advance real estate search platform. Discover verified listing </p>


          <form onSubmit={handleSearch} className={s.searchForm}>

            {/* Location */}
            <div className={s.searchField}>
              <div className={s.textPrimary}>
                <HiLocationMarker size={22} />
              </div>

              <div className={s.flexCol}>
                <label className={s.labelSmall}>
                  Location
                </label>

                <input
                  type="text"
                  placeholder="Where are you looking?"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={s.inputTransparent}
                />
              </div>
            </div>

            {/* Property Type */}
            <div className={s.searchField}>
              <div className={s.textPrimary}>
                <HiHome size={22} />
              </div>

              <div className={s.flexCol}>
                <label className={s.labelSmall}>
                  Property Type
                </label>

                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className={`${s.inputTransparent} cursor-pointer`}
                >
                  <option value="Select Type">Select Type</option>
                  <option value="flat">Flat/Apartment</option>
                  <option value="villa">Villa/House</option>
                  <option value="penthouse">Penthouse</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>
            </div>

            {/* Search */}
            <button
              type="submit"
              className={s.searchButton}
            >
              <HiSearch size={18} />
              Search
            </button>

          </form>

          {/*  stats  */}
          <div className={s.statsContainer}>
            <div className={s.statItemFlex}>
              <h3 className={s.statNumber}>12k+</h3>
              <p className={s.statLabel}>Ready Properties</p>
            </div>
            <div className={s.statItemBorder}>
              <h3 className={s.statNumber}>500+</h3>
              <p className={s.statLabel}>Agent Network</p>
            </div>

            <div className={s.statItemBorder}>
              <h3 className={s.statNumber}>4.9/5</h3>
              <p className={s.statLabel}>Rating</p>
            </div>
          </div>
        </div>



        {/*  hero image  */}
        <div className={s.heroImageContainer}>
          <div className={s.imageWrapper}>
            <img src={banner} alt="Modern luxury property" className={s.heroImage} />

            <div className={s.verifiedBadge}>
              <div className={s.badgeIconWrapper}>
                <HiShieldCheck size={24} className='text-primary' />
              </div>
              <div>
                <h4 className={s.badgeTitle}>Verified Listing</h4>
                <p className={s.badgeText}> Inspected by our professional team  </p>
              </div>

              <span className={s.preApproved0}></span>
            </div>


          </div>
        </div>
      </section>


      {/* category section  */}

      <section className={s.categorySection}>

        <div className={s.container}>
          <div className={s.categoryHeader}>
            <div className={s.categoryHeaderText}>
              <h2 className={s.categoryTitle}>Browse by Category </h2>
              <p className={s.categoryDesc}>
                Explore curated collection of properties tailored to your needs
              </p>
            </div>
          </div>

          <div className={s.categoryGrid}>
            {categories.map((cat, idex) => (
              <div key={idex} className={s.categoryCard} onClick={() => navigate('/properties?type=${cat.type}')}>
                <div className={s.categoryIconWrapper}>
                  {cat.icon}
                </div>
                <h3 className={s.categoryName}>{cat.name}</h3>
                <p className={s.categoryCount}>{cat.count.toLocaleString()} Properties </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/*  feaure seciton  */}

      <section className={s.featuredSection}>
        <div className={s.featuresContainer}>
          <div className={s.featuresList}>
            {features.map((f, idx) => (
              <div key={idx} className={s.featureCard} style={{ animationDelay: `${idx * 0.1}s` }}>

                <div className={s.featureIconWrapper}>
                  {f.icon}
                </div>
                <h3 className={s.featureTitle}>{f.title}</h3>
                <p className={s.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>

          <div className={s.featuresContent}>
            <h2 className={s.featuresHeading}>Why Real Estate <br />is the <span className={s.textGradient}>Preferred Choice</span> </h2>
            <p className={s.featuresSubtext}>
              We've reinvented the property search experience from the ground
              up. By focusing on transparency, technological precision, and
              user-centric design, we help you find not just a house, but a
              home.
            </p>
            <ul className={s.featuresListItems}>
              {[
                "Direct connection with certified agents",
                "Real-time market valuation data",
                "Secure document management system",
                "24/7 Premium customer support",
              ].map((item, idx) => (

                <li key={idx} className={s.listItem}>

                  <HiLightningBolt className='text-primary' /> {item}
                </li>
              ))}
            </ul>

            <a href='#process' className={s.learnMoreLink}>Learn More &rarr;</a>
          </div>



        </div>
      </section>

      {/* how it works  */}

      <section id="process" className={s.processSection}>

        <div className={s.container}>
          <div className={s.processHeader}>
            <span className={s.processBadge}>How it Works </span>

            <h2 className={s.processTitle}>
              Our seamless <span className={s.textGradient}>Process</span>
            </h2>
            <p className={s.processSubtitle}>
              We have simplified the journey of finding your dream home into 3 clear steps
            </p>
          </div>
          <div className={s.processGrid}>

            {[
              {
                step: "01",
                title: "Smart Search",
                desc: "Leverage our AI-driven Smart Search algorithms to find the best property matches tailored to your specific preferences.",
                icon: <HiLightningBolt size={32} />,
              },
              {
                step: "02",
                title: "Virtual Tours",
                desc: "Experience your future home from anywhere with our high-definition 3D virtual tours and immersive walkthroughs.",
                icon: <HiVideoCamera size={32} />,
              },
              {
                step: "03",
                title: "Verified Trust",
                desc: "Every listing is strictly audited for ownership and condition, ensuring your peace of mind and a secure transaction.",
                icon: <HiShieldCheck size={32} />,
              },
            ].map((p, idx) => (
              <div key={idx} className={s.processCard}>
                <div className={s.stepNumber} > {p.step}  </div>
                <div className={s.processIconWrapper}> {p.icon} </div>
                <h3 className={s.processCardTitle}> {p.title} </h3>
                <p className={s.processCardDesc}>{p.desc}</p>
              </div>
            ))}


          </div>

        </div>
      </section>


      {/* feature collection  */}

      <section className={s.featuredSection}>
        <div className={s.container}>
          <div className={s.featuredHeader}>
            <span className={s.featuredBadge}>Handpick for you</span>
            <h2 className={s.featureTitle}>Featured Collection</h2>
            <p className={s.featuredSubtitle}>Discover high-valued properties curated by out experts for their design </p>
          </div>

{loading ? (
  <div className={s.loadingContainer}> 
  <div className={s.loader}> </div>
  </div>
): error ? (
  <div className={s.errorContainer}>{error} </div>
): (
  <div className={s.processGrid}> 

        {properties
                .filter((p) => p)
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 6)
                .map((property) => (
                  <PropertyCard
                    key={property._id}
                    property={property}
                    isWishlisted={wishlistedIds.includes(String(property._id))}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
                
                  </div>
)}



<div className={s.discoverButtonContainer}>
<button onClick={() => navigate("/properties")} className={s.discoverButton} >Discover More </button>
</div>

        </div>
      </section>


{/* footer  */}
<footer className={s.footer}>

<div className={s.container}>
<div className={s.footerMainGrid}>
<div className={s.footerBrand}>
<div className={s.brandLogo}>
<div className={s.brandIcon}>
RE
</div>
Real Estate 
</div>

<p className={s.brandDesc}>
Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quod inventore perspiciatis ad saepe molestiae tenetur in veritatis impedit laboriosam necessitatibus?
</p>

<div className={s.socialIcons}>
    {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
                  (Icon, idx) => (
                 <a href='#' key={idx} className={s.socialIcon}> <Icon  size={16}/> </a>
                  ),
                )}
</div>


</div>


{/* Column 2: Quick Links */}
            <div>
              <h4 className={s.footerHeading}>Company</h4>
              <ul className={s.footerLinks}>
                <li>
                  <a href="/" className={s.footerLink}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/properties" className={s.footerLink}>
                    Property
                  </a>
                </li>
                <li>
                  <a href="/wishlist" className={s.footerLink}>
                    Wishlist
                  </a>
                </li>
                <li>
                  <a href="/contact" className={s.footerLink}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>
    {/* Column 3: Contact Info */}
            <div>
              <h4 className={s.footerHeading}>Support</h4>
              <ul className={s.footerLinks}>
                <li className={s.contactInfo}>
                  <HiMail className="text-primary text-xl" />{" "}
                  contact@reestate.com
                </li>
                <li className={s.contactInfo}>
                  <HiPhone className="text-primary text-xl" /> +91 1234567890
                </li>
                <li className={s.contactInfoStart}>
                  <HiLocationMarker
                    className={`text-primary ${s.contactIcon}`}
                  />
                  123 Business Hub, India
                </li>
              </ul>
            </div>


            {/* Column 3: Contact Info */}

<div>
  <h4 className={s.footerHeading}>Newsletter</h4>
  <p className={s.newsletterDesc}>Subscribe to our newsletter </p>
  <div className={s.newsletterInputWrapper}>
    <input type="email" placeholder='Enter your Email ' className={s.newsletterInput} />
    <button className={s.newsletterButton}>Join</button>
  </div>
</div>

</div>



{/* bottom bar  */}

<div className={s.bottomBar}>
<div className={s.bottomBarFlex}>
<p > &copy; {new Date().getFullYear() } RealEstate. All rights reserved.</p>

<div className={s.footerLegalLinks}>
<a  href='#' className={s.footerLink}>Privacy </a>

<a  href='#' className={s.footerLink}>Terms & conditions </a>


<a  href='#' className={s.footerLink}>Cookies </a>

</div>
</div>




</div>
</div>
</footer>



    </div>
  )
}


export default LandingPage; 