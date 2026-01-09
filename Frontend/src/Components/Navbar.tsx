
const Navbar = () => {

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/40 z-50 border-b border-yellow-100 shadow-lg">
      <div className="container mx-auto flex flex-col items-center justify-center">
         <p className="text-3xl font-bold mt-2">Green Space</p>
         <p className="text-lg mb-1">Connecting people to green spaces</p>
     </div>
   </nav>
  )
};

export default Navbar;