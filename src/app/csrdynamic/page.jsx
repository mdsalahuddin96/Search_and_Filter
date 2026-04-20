"use client";
import FoodCard from "@/components/FoodCard";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const CSRDynamicSearching = () => {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState("");
  const [searchInp, setSearchInp] = useState("");
  const [searchBy, setSearchBy] = useState("");
  const fetchFood = async (category = "", search = "") => {
    const res = await fetch(
      `https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`,
    );
    const foods = await res.json();
    setFoods(foods.data);
  };
  useEffect(() => {
    fetchFood(category, searchBy);
  }, [category, searchBy]);

  const handleFilter = (e) => {
    const filterby = e.target.value;
    setCategory(filterby);
  };

  const handleSearch = () => {
    setSearchBy(searchInp);
  };

  return (
    <div className="container mx-auto mt-10 ">
      {/* Search Section */}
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
        <button className="btn btn-neutral join-item" onClick={handleSearch}>
          Search
        </button>
      </div>
      {/* Filter Section */}
      <div className="my-5">
        <select className="select" onChange={handleFilter}>
          <option value="">All Category</option>
          <option value="dish">Dish</option>
          <option value="burger">Burger</option>
          <option value="biriyani">Biriyani</option>
          <option value="beverage">Beverage</option>
        </select>
      </div>

      {/* Food Sections */}

      <div className="grid grid-cols-3 mt-10 gap-4">
        {foods.length === 0 ? (
          <p className="text-center font-bold text-3xl mt-10">No Food Founds</p>
        ) : (
          foods.map((food) => <FoodCard key={food.id} food={food}></FoodCard>)
        )}
      </div>
    </div>
  );
};

export default CSRDynamicSearching;
