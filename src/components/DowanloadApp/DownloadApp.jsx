
import { assets } from '../../assets/assets'

const DownloadApp = () => {
  return (
    <section className='download-app' id='mobile-app'>
        <div className="container flex-center flex-col gap-4">
            <p className='text-3xl max-md:text-xl font-semibold text-center'>For Better Experience Download <br /> Tomato App</p>
            <div className="imgs flex-center gap-3 w-full">
                <img src={assets.play_store} className='cursor-pointer max-lg:w-[50%] lg:w-[30%]' alt="play Store" />
                <img src={assets.app_store} className='cursor-pointer max-lg:w-[50%] lg:w-[30%]' alt="App Store" />
            </div>
        </div>
    </section>
  )
}

export default DownloadApp;