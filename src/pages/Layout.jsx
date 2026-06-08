import { Outlet } from "react-router";

const Layout = () => {
    return(
        <>
            <div className="flex flex-1">
                <div className="w-56">
                    <ul className="">
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </div>
                <div className="">
                    <Outlet />
                </div>
            </div>
        </>
    )
};

export default Layout;