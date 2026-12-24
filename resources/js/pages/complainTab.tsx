import complain from "@/routes/complain";
import Header from '../../component/header';
import Nav from '../../component/navbar';
interface Complain {
    id: number;
    name: String;
    complain: String;
    timestamps: Date;
}

interface Props {
    complains: Complain[];
}


export default function ComplainTable({ complains }: Props) {
    return (
        <>
        <div className='bg-amber-500'>
                        <Header logo="/images/logo.jpg" logoName="Wallpaper" />
                    </div>
                    <Nav />
            {/* <div>
                <ul>
                    {complains.map((item) =>
                    (
                        <li key={item.id}>
                            {item.name}---
                            {item.complain}
                        </li>
                    ))}
                </ul>
            </div> */}
            <div className="bg-amber-200 p-5">
                <div className="grid grid-cols-3">
                    <div className="border-b border-r border-l">Name</div>
                    <div className="border-b border-r border-l col-span-2">Complain</div>            </div>
                <div >
                    {complains.map((items) =>
                    (

                        <div className="grid grid-cols-3" key={items.id}>
                            <div className="border-b-3 border-r=3 border-l-3 border-3 p-5">
                                <p className="font-bold ">{items.name}</p>
                            </div>
                            <div className="border-b-3 border-r-3 border-l-3 border-3 p-5 border-black col-span-2">
                                <p>{items.complain}</p>
                            </div>
                        </div>
                    ))}
                </div >
            </div>
        </>
    )
}