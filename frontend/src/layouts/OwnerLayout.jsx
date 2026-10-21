import { Outlet } from "react-router-dom";
import OwnerSidebar from "../components/Owner/OwnerSidebar";

function OwnerLayout() {

    return (

        <div className="flex min-h-screen">

            <OwnerSidebar />

            <div className="flex-1 bg-gray-100 p-8">

                <Outlet />

            </div>

        </div>

    );

}

export default OwnerLayout;