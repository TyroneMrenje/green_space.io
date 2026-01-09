

function Footer() {

    const year= new Date().getFullYear();
    return(
       <div>
            <p>
            $copy; Developed by Tyrone Mrenje {year}. All rights reserved.
            </p>
        <div className="flex gap-4">
         
          <a href="https://www.linkedin.com/in/tyrone-mrenje/" aria-label="Linkedin">
            <img 
              className="w-7 invert transition duration-300 hover:-translate-y-1 hover:scale-110"
              alt="LinkedIn"
            />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=tyronemrenje1985@gmail.com" aria-label="Gmail">
            <img 
              
              className="w-7 transition duration-300 hover:-translate-y-1 hover:scale-110 dark:invert"
              alt="Email"
            />
          </a>
        </div>
       </div>

    )
}

export default Footer;