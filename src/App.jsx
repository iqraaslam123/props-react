import React from 'react'
import Cards from './components/Cards'
import "./App.css"
// import { Bookmark } from 'lucide-react'

function App() {
  const jobsData = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/500px-Google_%22G%22_logo.svg.png",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "New York, USA",
    color: "#E3F2FD"
  },
  {
    brandLogo: "https://cdn-icons-png.freepik.com/512/0/747.png",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$80/hr",
    location: "Cupertino, USA",
    color: "#FCE4EC"
  },
  {
    brandLogo: "https://pngimg.com/uploads/meta/meta_PNG4.png",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "Product Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "London, UK",
    color: "#E8F5E9"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Berlin, Germany",
    color: "#FFF3E0"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALgAAACUCAMAAAAXgxO4AAAAulBMVEX///+0AADmAADlAACwAADdpqbhsbGcAACtAACkAACRAACpAADQgoLXlJSgAAD3xcXqxcWJAACWAACEAADXsLB+AADXpqbeAADUAAD629vNAADHjo774ODNpaX97u7HAADFgoK6goL2uLjrYWHnMDDoOjrzpKS8AADSnJzLdnbBpaXve3voQkLvhYXnKSnqS0vznJzmHR3tcnLxjo71ra350dG4k5O0NTXDlZWzEhK6MjLATEzGZGTHsLCEQyVJAAAGwklEQVR4nO2c2XbbNhCGSYAJN1s2ySqUHFXylniJF3lr2qZ9/9cqgMFGEkx6Tk/D/4JzIpNOdPFx8mM2QIqi2WabbbbZZpttttmQbHMUts3wrevjsG1/PrWwaz5iw7felFnIync/n1rY7YpJTGaBGaMfQ5cfJHHIkvcTYEfRrxkTlIwTLt3KC/8yeCsYeMUI1Tfp8buBdNHAd47Wt/a8/1Yw8Cbr+1s/x33/rWDgVbEa6ETZQ395goEXzW7gbXqAvlbQwKsy7HH+CA5eNO2Iy3txBQ98TCt7cPCqNgrhnlDEq6cVLPAPqSBfdYK4vX86ggaviybu8Dqvd7WCB16l4eXZS/to4JJ8ZV3NnefFbUcrgOCklYDLn4HB81Quzz6xuSKDLwT4ctUj1jedtI8HnhZVPqKVC2Bw5fIqFFeE1y/fUMHflQJcxJUd45xCCrcxRf7yigte5hI8H/RvWisulIOBZwJckPfbCUu+RgVPSCvN1Qi4S/to4Alppe6GQwvuQjkaeFZSKB9rJ2xcQQOPMwWu0j4f+tylfTzwUuWgIuxxdme6fTjwhLRS/ajbhwMXWlHLM1FrkV7+jZkiAoJTXClGlme7QQU3obynFVvb6rR/kAGCS5c3+RBcvT6hgseUg4pluF4xk6HTEhFchfJdVyO2nXhBBVeh3KZ9TyX0C39ULj/Ng6tzUnATyld6T0V72myv0GQIEVyl/e90+0orp4vg6pwYnEJ52lLnw91OnPr5SWrlNC1DLp8WXMYVuTzdZKizPtVkSICHXD45+He18qzAczxwHcqrxosppnVWZYt461mRh1w+MbhpJ04CFTmjtH9W5yGRT+1xaieqhQmHtDDthvOF9HgaIp8Y3LQTVetvSnA7v314QwU3af/KE4ivlc/RWZUuAiKfGtzkoN5kyLr/QoHnw3plenAqEeWQnwfaZr4+q4JamRw8oZHWcnQy9FtTCJcPtIIArkJ5f8hvwLkArwNamRzcthMtY53TQrpeYV+XRZ0Oc9D04DoHjZ0DYbtlUdT5QCvTg+u4Irt9M5swtaIK5m3RKJcneODdDm6Q+zMJvgAET36klaYKxBUA8FjvTtB+rX8cQd8JGUmt4IHrHLQcmSJKrRQDrSCAm3aiHgFvlwGtIICbdkIN+U07QZNPCutaKwkcuIkrsalVOPMegbGrJSi4aScKe4iiO9VaVcPlCQGulqdsJ2wH1z3txPNhDsIAT5xWbMrkphESlyuKKxkceFzatG8aN0aLU8eVSsWVEg+8E8qHx7TYYqAVEHDdTjRfTZvPrGDU62RZ9EI5CjjtZDW3T+EjfUzUKzUiuHC5HFM0t/vOsTJ3LZteO4ECTjmo+n0zsq9yIsA7Iy0UcGonqo/RRZi8TXvLEwdcLk8B/nnE5QkquArlAnx9OVS5vJxU3RIRCTxPi4+R0ArXsZCYzVPUVWdMgQMutSLBX3lYLHG3ncABl5MhCR7ZDzN1w3mvncABl6cpFPizV6x4hYvSilueSOBlXkvwt5G4sluCgguXpxJ8+0h9m9sNIvAVdXAZIHipwKO9qbF0TW6UXvqhHAk80eBHT2GtXPlxBQk8LhcKXKV9sw9kVMN67QQUeKbB9yPL028noMCTnMC3ptm0OZRuqJ2g2hYM/JD++dEOVtyMRV698ScUeFxq8PPwJ7Fp4kztBCb45iEs8hMaleOBZxo8etGjQx3BTTxvXdoHBT8fiStZgwmeGPDto82XjlqOKSozpgAFj+79rxrwDt4Wpp1ABV/zrrvNr4mZIqKCR09uquLiOXftBCz4Z7vX6Z3PtlrJEljwtZd37EW43OxOwIJHX7iTiWdqd0K6HBb81S1Pm4D83QlY8M2nQSBXFlcUV2DBZbdvBM7cH9tO4IIfcTOf6Hqe6pUcFzxyDT43R0DlY+xodwIY/D6wGSSN2glg8Dcnb7uBKF1OrScw+DY45FetZ52mwODR3kwn3HaQ9DiNtJDBxyZDaqSFDC6H/Lq64vYgiPD+TtS29S/I4P0NIRMdRQ4qoMG33AyG7HxIwYu4gg3uNg+750BWS3TwI86GZZb4G5GDsME3l/bzQX5jwbKmwganyZBdl3aH4gQe/Lx1My1PMm3RgIO7yVBX69kSHFxNhlyhZZ9gh+7xaMO5HwztjKX6ewLs4Sk4aXH8RzYEjx6eWtaJKLpemRBc0mZJ/Oe3v24ODq+v370/Pg59/ev5+et+v3+5f754vLSPwFbTgB9mWZZ8uzl8f7zebLb/7itot9vtZr0+et0/30n0D/8zYtg26//4fbnbt8B/zmyzzTbbbLPNNttsE9o/yrCIDiVZFvoAAAAASUVORK5CYII=",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "Motion Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Los Angeles, USA",
    color: "#F3E5F5"
  },
  {
    brandLogo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKoAAACUCAMAAAA02EJtAAAAh1BMVEX///8Aru//wg6Nxj/yZSL/vwD2+vIAqu/+9PHybzvwSwD++PT6/fb/3I0Ao+17y/X96+b5wrDm8trl8/yv3Pj/8dX/xSX/2ISTyU2Gwy6/3pyL0fZ8vwvxVgAAoO3xWiTyYiz5xrmZy1fE4KTvKADvNwD4u6q525Lv+P3N6/r/9+f/3pX/6r9puAIOAAAA60lEQVR4nO3ayU7CYACF0QoqCpQ6C06ooOLw/s9n2q7cef0Tkybn29/kPMCtKkmSJEkaaEd5s254mDcvkp6sj9Men9rh2fMybbwpo0730+5PO+pynLa6QUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUX9Sd1O015eO+rqLu6tiFrN8vrh/A+VUaWBtGtu05r3dvjxWcd9FVHPHyZpi4t2eDk6iKvLqIu9tElPvRqloaKioqKioqKioqKioqKioqKioqKioqKioqKioqKiov4TdTjXhV2T1x9C6uu4skOIJEmSJOkXfQNPRcCxtsm8rAAAAABJRU5ErkJggg==",
    companyName: "Microsoft",
    datePosted: "4 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$110/hr",
    location: "Toronto, Canada",
    color: "#E0F2F1"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoQHDufcEAlOR_elnoOiUcaC1RETpz00yjCA&s",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$125/hr",
    location: "Austin, USA",
    color: "#FFFDE7"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/060/100/974/non_2x/adobe-logo-square-rounded-adobe-logo-adobe-logo-free-download-free-png.png",
    companyName: "Adobe",
    datePosted: "8 days ago",
    post: "Visual Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "San Jose, USA",
    color: "#E1F5FE"
  },
  {
    brandLogo: "https://png.pngtree.com/element_our/png/20181011/spotify-social-media-icon-design-template-vector-png_127005.jpg",
    companyName: "Spotify",
    datePosted: "2 months ago",
    post: "UX Researcher",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$115/hr",
    location: "Stockholm, Sweden",
    color: "#F9FBE7"
  },
  // {
  //   brandLogo: "https://logo.clearbit.com/airbnb.com",
  //   companyName: "Airbnb",
  //   datePosted: "3 weeks ago",
  //   post: "Frontend Engineer",
  //   tag1: "Contract",
  //   tag2: "Mid Level",
  //   pay: "$105/hr",
  //   location: "Paris, France",
  //   color: "#FBE9E7"
  // }
];


  return (
    <> <h1 className='heading'>Props in React 🔥  </h1>
    <div className='parent'>
     
      {jobsData.map((job, index) => (
        <Cards 
          key={index}
          brandLogo={job.brandLogo}
          companyName={job.companyName}
          datePosted={job.datePosted}
          post={job.post}
          tag1={job.tag1}
          tag2={job.tag2}
          pay={job.pay}
          location={job.location}
          color={job.color}
        />
      ))}

      
    </div>
    <p className='heading'>Made by Iqra Aslam ♥</p>
    </>
  )
}

export default App
