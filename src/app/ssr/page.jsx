import FilterFood from "@/components/FilterFood";
import FoodCard from "@/components/FoodCard";
import SearchFood from "@/components/SearchFood";
import React, { Suspense } from "react";

const getFoods = async (category = "", search = "") => {
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`,
  );
  return res.json();
};
const SSRPage = async ({ searchParams }) => {
  const sp = await searchParams;
  const data = await getFoods(sp.category, sp.search);
  const foods = data.data;
  return (
    <div className="container mx-auto mt-10 ">
      <Suspense fallback={<p className="text-4xl text-red-600">Loading foods...</p>}>
        <SearchFood />
        <FilterFood />
      </Suspense>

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

export default SSRPage;
