"use client";

import FoodCard from "@/components/FoodCard";
import { useEffect, useState } from "react";

const CSRPage = () => {
  const [foods, setFoods] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchInp, setSearchInp] = useState("");
  useEffect(() => {
    const fetchFood = async () => {
      const res = await fetch("http://localhost:5000/foods");
      const foods = await res.json();
      setFoods(foods);
      setFilteredData(foods);
    };
    fetchFood();
  }, []);

  const handleSearch = () => {
    if (searchInp.trim()) {
      const expectedFoods = foods.filter((food) =>
        food.dish_name.toLowerCase().includes(searchInp.toLowerCase()),
      );
      setFilteredData(expectedFoods);
    }
  };
  const handleFilter = (e) => {
    const filterby = e.target.value;
    if (!filterby) {
      setFilteredData(foods);
    } else {
      const expectedFoods = foods.filter(
        (food) => food.category.toLowerCase() === filterby.toLowerCase(),
      );
      setFilteredData(expectedFoods);
    }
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
          <option value="Rice">Rice</option>
          <option value="Fast Food">Fast Food</option>
          <option value="Street Food">Street Food</option>
        </select>
      </div>

      {/* Food Sections */}

      <div className="grid grid-cols-3 mt-10 gap-4">
        {filteredData.length === 0 ? (
          <p className="text-center font-bold text-3xl mt-10">No Food Founds</p>
        ) : (
          filteredData.map((food) => (
            <FoodCard key={food.id} food={food}></FoodCard>
          ))
        )}
      </div>
    </div>
  );
};

export default CSRPage;
