import { Head } from '@inertiajs/react';

export default function Welcome() {
    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-white lg:justify-center lg:p-8 dark:bg-[#0a0a0a]">
                <div>
                    <h1>You make it</h1>
                </div>
            </div>
        </>
    );
}
