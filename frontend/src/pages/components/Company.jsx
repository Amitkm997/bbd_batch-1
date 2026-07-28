import React, { useEffect, useState } from 'react'
import CompanyCard from '../CompanyCard'
import API from '../../service/api'
export default function Company() {
   const[companies,setCompanies]=useState([])
   useEffect(()=>{
       fetchUser()
   },[])

   async function fetchUser(){
       const response=await API.get('/company');
       setCompanies(response.data.companies);
   }
  return (
     <section className='bg-gray-100 py-16'>
         {/* Top Hiring Comapanies  */}
            <div className='max-w-7xl mx-auto px-6'>
              <h2 className='text-3xl font-bold text-center mb-10'>Top Hiring Comanies</h2>
              <input type="text" 
              placeholder='Search Company...' 
            //   value={search} 
              onChange={(e)=>setSearch(e.target.value)}/>
              <div className='grid md:grid-cols-3 gap-6'>
               {
                  companies.map((cur)=>{
                     return <CompanyCard key={cur._id} id={cur._id} name={cur.companyName} role={cur.role} salaryPackage={cur.salaryPackage} location={cur.location}/>
                  })
               }

                
              </div>
    
            </div>
           </section>
  )
}
