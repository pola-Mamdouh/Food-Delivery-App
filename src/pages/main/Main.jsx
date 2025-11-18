import ExploringMenu from "../../components/exploringMenu/ExploringMenu";
import DownloadApp from "../../components/DowanloadApp/DownloadApp";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import Home from "../home/Home";

const Main = ({categoryItemHandler,category}) => {
  return (
          <main>
            <Home />
        <ExploringMenu
          categoryItemHandler={categoryItemHandler}
          category={category}
        />
        <FoodDisplay category={category} />
        <DownloadApp />
      </main>
  )
}

export default Main