'use client'

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

const FilterFood = () => {
    const pathName=usePathname();
    const searchParams=useSearchParams()
    const route=useRouter();
    const params=new URLSearchParams(searchParams)
    const handleFilter=(e)=>{
        const filterby=e.target.value;
        if(filterby){
            params.set('category',filterby);
        }
        else{
            params.delete('category')
        }
        route.replace(`${pathName}?${params}`)
    }
  return (
    <div className="my-5">
      <select className="select" onChange={handleFilter}>
        <option value="">All Category</option>
        <option value="dish">Dish</option>
        <option value="burger">Burger</option>
        <option value="biriyani">Biriyani</option>
        <option value="beverage">Beverage</option>
      </select>
    </div>
  );
};

export default FilterFood;
