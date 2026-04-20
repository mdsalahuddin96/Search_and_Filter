'use client'

import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";

const SearchFood = () => {
    const pathName=usePathname();
    const route=useRouter()
    const searchParams=useSearchParams()
    const params=new URLSearchParams(searchParams)
    const [searchInp,setSearchInp]=useState('')
    const handleSearch=()=>{
       if(searchInp){
        params.set('search',searchInp);
       }
       else{
        params.delete('search')
       }
       route.push(`${pathName}?${params}`)
    }
    return (
        <div className="join flex justify-center items-center">
        <div>
          <label className="input validator join-item">
            <input
              type="text"
              value={searchInp}
              onChange={(e) => setSearchInp(e.target.value)}
              placeholder="Search Food"
              required
            />
          </label>
        </div>
        <button className="btn btn-neutral join-item" onClick={handleSearch} >
          Search
        </button>
      </div>
    );
};

export default SearchFood;