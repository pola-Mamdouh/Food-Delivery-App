import "./home.css";

const Home = () => {
  return (
    <div className="home ">
      <div className="container ">
        <div className="content max-w-[50%] flex justify-between flex-col gap-3 ml-5!">
          <h2 className="text-[clamp(1.5rem,5vw,4.5rem)] font-medium text-white">
            Order your <br /> favorite food here
          </h2>
          <p className="text-white text-[clamp(12px,2vw,16px)] max-sm:hidden">
            choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise. Our
            mission it to staff your cravings and elevate your.
          </p>
          <button className=" flex-center rounded-3xl border-white border-2 py-3! px-6! bg-white text-[clamp(.5rem,4.5vw,1rem)] cursor-pointer w-fit">
            view menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
