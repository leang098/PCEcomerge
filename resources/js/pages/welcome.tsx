import { Head } from '@inertiajs/react';
import Navbar from '../../component/navbar';
import Footer from '../../component/footer';
import Card from '../../component/card';
import Header from '../../component/header';
import Nav from '../../component/navbar';

export default function Welcome() {
    return (
        <>
            <div className='bg-amber-500'>
                <Header logo="/images/logo.jpg" logoName="Wallpaper" />
            </div>
            <Nav />
            <div className="justify-center flex mt-10"></div>
            <div className="items-center bg-blue-500 text-white lg:justify-center lg:p-8 w-full border">
                <div className="">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg-grid-cols-6 p-5 justify-between">

                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="/images/gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                    </div>
                </div>
                <div>
                    <Footer />
                </div>
            </div>
        </>
    );
}
