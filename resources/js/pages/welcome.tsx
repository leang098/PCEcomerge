import { Head } from '@inertiajs/react';
import Navbar from '../../component/navbar';
import Footer from '../../component/footer';
import Card from '../../component/card';
export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <div className="items-center bg-blue-500 text-white lg:justify-center lg:p-8 w-full border">
                <div className="flex">
                    <Navbar />
                </div>
                <div className="">
                    <div>
                        <span>Category</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg-grid-cols-6 p-5 justify-between">

                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
                        </div>
                        <div>
                            <Card image="D:\Doc\laravel project\testing-project\public\images\gameicon.jpg" name='Computer' description='' buttonText='Browse' />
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
