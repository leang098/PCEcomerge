import { Form } from '@inertiajs/react';
import { store } from '@/actions/App/Http/Controllers/ComplainController';
import Nav from '../../component/navbar';
import { Head } from '@inertiajs/react';
import Header from '../../component/header';
export default function About() {
    return (
        <>
            <Head title="About"/>
            <Header logo="/images/logo.png" logoName="Wallpaper" />
            <Nav />
            <div className="justify-center flex mt-10">

                <h1 className="text-dark-500 text-5xl">About us</h1>
            </div>
            <div className="justify-center flex mt-10  max-w-fit ml-5 mr-5 bg-gray-950 p-0 rounded-lg sm:max-w-fit md:max-w-fit lg:max-w-fit xl:max-w-fit 2xl:max-w-fit">
                <p className="text-white m-10">Our site is created for you. We want to provide the greates and smoothenn experience to user as possible. Our product is high quaily with wide range of price to ensure our customer find what they need.
                    And if user encounter any inconvenient don't hesitate to reach out to our 24/7 support team. We will find the solution and fix the problem as soon as possible.
                    If you have any question or complain use our submit form below.
                </p>
            </div>
            <div className="contact flex justify-center mt-10  border-black-100 border-2 rounded-lg p-10 max-w-fit ml-20 mr-20 bg-white-950">
                <Form className="space-y-4" placeholder='Complaim form' {...store.form()} resetOnSuccess>
                    {({ errors, processing, wasSuccessful }) => (
                        <>
                            <div>

                                <input name="name" type="text" placeholder="Name:" required />
                                {errors.name && <p role="alert">{errors.name}</p>}
                            </div>
                            <div>
                                <textarea name="complain" placeholder="Your complaint" required />
                                {errors.complain && <p role="alert">{errors.complain}</p>}
                            </div>
                            <div>
                                <button type="submit" disabled={processing}>
                                    {processing ? 'Submitting…' : 'Submit'}
                                </button>
                            </div>
                            {wasSuccessful && <p>Thanks, your complaint was submitted.</p>}
                        </>
                    )}
                </Form>
            </div>

        </>
    );
}