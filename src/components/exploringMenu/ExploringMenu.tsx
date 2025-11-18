import  './ExploringMenu.css'
import { menu_list } from "../../assets/assets";
const ExploringMenu = ({
  category,
  categoryItemHandler,
  activeImgCategory,
}) => {
  return (
    <section className="exploring-menu container py-6" id='exploring-menu'>
      <h1 className='font-bold text-4xl py-3!'>Exploring our Menu</h1>
      <p className='lg:pt-3! lg:pb-6! max-sm:pb-2!'>
        choose from a diverse menu featuring a delectable array of dishes crafted
        with the finest ingredients and culinary expertise. Our mission it to
        staff your cravings and elevate your.
      </p>
      <div className="category-items flex-between gap-2 overflow-x-auto max-md:pb-2!">
        {menu_list.map(({ id, menu_name, menu_image }) => {
          return (
            <div
              onClick={() => categoryItemHandler(menu_name)}
              className="menu-item flex-center flex-col  cursor-pointer"
              key={id}
            >
              <div className={`${category === menu_name ? "active" : ""} max-sm:w-20 `} >
                <img src={menu_image} alt={menu_name} className='w-full'/>
              </div>

              <h3>{menu_name}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ExploringMenu;
