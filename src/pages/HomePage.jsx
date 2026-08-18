import React from "react";
import { FaBriefcase, FaBuilding, FaSearch, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const HomePage = () => {
  const categories = [
    { name: "Technology", icon: "💻", count: 245 },
    { name: "Marketing", icon: "🔉", count: 123 },
    { name: "Design", icon: "🎨", count: 431 },
    { name: "Sales", icon: "💰", count: 124 },
    { name: "Finance", icon: "💻", count: 65 },
    { name: "Healthcare", icon: "🏥", count: 32 },
  ];
  const stats=[
     {icons:FaBriefcase,label:"Jobs Posted",value:'1245+'},
      {icons:FaBuilding,label:"Companies",value:'145+'},
        {icons:FaUser,label:"JobSeeker",value:'1245+'},
  ]
  return (
    <div className="min-h-screen bg-gray-50" >
       {/* Hero Section */}
       <section className="bg-linear-to-r from-blue-500 to-teal-200 text-white py-20">
         <div className="mx-auto px-4 container">
           <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Find Your Dream Job Today
            </h1>
             <p className="text-xl mb-8 text-blue-100">connect with top companies and discover opportunities that match your skills</p>
           </div>
           {/* Search Bar */}
           <div className="bg-white rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2 mt-8">
            <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-300">
              <FaSearch  className="text-gray-400 mr-2"/>
              <input className="w-full py-3 focus:outline-none text-gray-700"/>
            </div>
            <Link to='/jobs' className=" font-medium  bg-gray-300 text-white px-8 py-3 rounded-lg hover:bg-gray-400">
            Search Jobs</Link>
           </div>
         </div>

       </section>
       {/* stats section */}
        <section className="py-12 bg-gray-50">
            <div className="container  mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto items-center">
                {stats?.map((stat,index)=>(
                 <div className="text-center" key={index}>
                    <stat.icons className="text-4xl mx-auto mb-3 text-blue-500" />
                    <div className="text-3xl font-bold text-gray-900 mb-1" >{stat.value}</div>
                    <div className="text-gray-600 text-gray-600">{stat.label}</div>
                 </div>
                )
                 
                )}
              </div>
            </div>
        </section>
        {/* categories section  */}
        <section className="py-12 bg-gray-100">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Browse Jobs by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mx-auto max-w-6xl">
              {categories.map((category, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="text-4xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                  <p className="text-gray-600">{category.count} jobs available</p>
                </div>
              ))}
            </div>
          </div>
        </section>
   
    </div>
  )

};

export default HomePage;
