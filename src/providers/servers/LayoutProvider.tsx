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
		{children}
	</Fragment>;
};

export default LayoutProvider;
