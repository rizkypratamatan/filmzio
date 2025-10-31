import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import React, {Fragment} from "react";


type Props = {
	children: React.ReactNode;
};

const LayoutProvider: React.FC<Props> = async({children}) => {
	return <Fragment>
		<Header/>
		<Sidebar/>
		<div className="pl-50 pt-17.5">
			{children}
		</div>
	</Fragment>;
};

export default LayoutProvider;
