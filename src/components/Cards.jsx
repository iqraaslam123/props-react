import React from 'react'
import { Bookmark } from 'lucide-react'
import Swal from 'sweetalert2'

function Cards(props) {
  
  const handleSave = () => {
    Swal.fire({
      title: 'Job Saved!',
      text: `${props.post} at ${props.companyName} has been saved to your bookmarks.`,
      icon: 'success',
      timer: 2000,
      timerProgressBar: true,
      showConfirmButton: false,
      background: '#fff',
      iconColor: '#667eea',
      toast: true,
      position: 'top-end',
      showClass: {
        popup: 'animate__animated animate__fadeInRight'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutRight'
      }
    })
  }

  const handleApply = () => {
    Swal.fire({
      title: 'Apply for this job?',
      text: `You're about to apply for ${props.post} position at ${props.companyName}`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#667eea',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, apply now!',
      cancelButtonText: 'Cancel',
      background: '#fff',
      reverseButtons: true,
      showClass: {
        popup: 'animate__animated animate__fadeInDown'
      },
      hideClass: {
        popup: 'animate__animated animate__fadeOutUp'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: 'Application Submitted!',
          html: `
            <div style="text-align: left; padding: 10px;">
              <p style="margin: 5px 0;"><strong>Position:</strong> ${props.post}</p>
              <p style="margin: 5px 0;"><strong>Company:</strong> ${props.companyName}</p>
              <p style="margin: 5px 0;"><strong>Location:</strong> ${props.location}</p>
              <p style="margin: 5px 0;"><strong>Salary:</strong> ${props.pay}</p>
            </div>
          `,
          icon: 'success',
          timer: 3000,
          timerProgressBar: true,
          showConfirmButton: true,
          confirmButtonColor: '#667eea',
          confirmButtonText: 'View Applications',
          background: '#fff',
          iconColor: '#667eea',
          showClass: {
            popup: 'animate__animated animate__zoomIn'
          }
        }).then((result) => {
          if (result.isConfirmed) {
            Swal.fire({
              title: 'My Applications',
              text: 'You can view all your applications in the dashboard.',
              icon: 'info',
              confirmButtonColor: '#667eea',
              timer: 2000,
              showConfirmButton: false,
              background: '#fff',
              toast: true,
              position: 'top-end'
            })
          }
        })
      }
    })
  }

  const handleBookmarkHover = () => {
    Swal.fire({
      title: 'Save for later',
      text: 'Click to save this job to your bookmarks',
      icon: 'info',
      timer: 1500,
      showConfirmButton: false,
      background: '#fff',
      toast: true,
      position: 'top-end',
      iconColor: '#667eea',
      width: '250px',
      padding: '10px'
    })
  }

  return (
    <div className="card" style={{ backgroundColor: props.color }}>
      <div>
        <div className="top">
          <img src={props.brandLogo} alt={`${props.companyName} logo`} />
          <button 
            onClick={handleSave}
            onMouseEnter={handleBookmarkHover}
            className="save-btn"
          >
            Save <Bookmark size={16} />
          </button>
        </div>

        <div className="center">
          <h3>{props.companyName} <span>{props.datePosted}</span></h3>
          <h2>{props.post}</h2>
          <div className="tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
        <button 
          onClick={handleApply}
          className="apply-btn"
        >
          Apply Now
        </button>
      </div>
    </div>
  )
}

export default Cards


// import React from 'react'
// import { Bookmark } from 'lucide-react'

// function Cards(props) {
//   return (
    
//     <div className="card " style={{ backgroundColor: props.color }}>
      
//       <div>
        
//         <div className="top">
//           <img src={props.brandLogo} alt="" />
//           <button>Save <Bookmark/></button>
//         </div>

//         <div className="center">
//           <h3>{props.companyName} <span>{props.datePosted}</span></h3>
//           <h2>{props.post}</h2>
//           <div className="tags">
//             <h4>{props.tag1}</h4>
//             <h4>{props.tag2}</h4>
//           </div>
//         </div>
//       </div>

//       <div className="bottom">
//         <div>
//           <h3>{props.pay}</h3>
//           <p>{props.location}</p>
//         </div>
//         <button>Apply Now</button>
//       </div>
//     </div>
//   )
// }

// export default Cards