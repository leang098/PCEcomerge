import { usePage, router } from '@inertiajs/react';
export default function Navbar() {
    const { auth } = usePage().props;
    function handlelogout() {
        router.post('/logout');
    }
    
    return (
        <>
        <div>
            <div className='flex justify-end pr-5 bg-gray-900 pt-5 text-white'><p id="user" className="user">{auth.user ? auth.user.name : 'Guest'}</p></div>
        </div>
            <nav className="bg-gray-900 text-white p-4 grid grid-cols-4 justify-around w-full h-13">
                <div className="outlines outlines-menu "><a href="/">Home</a></div>
                <div className="outlines outlines-menu "><a href='/complain'>Complain</a></div>
                <div className="outlines outlines-menu "><a href="/about">About</a></div> 
                <div className='outlines '>{auth.user ? <button id='logout' name='logout' className='flex content-end' onClick={handlelogout}>Log out</button> : <a className='self-end outlines' href='/login'>Login</a>}</div>
            </nav>
        </>
    )
}