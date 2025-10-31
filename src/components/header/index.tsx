import Account from "@/components/header/Account";
import Logo from "@/components/header/Logo";
import Search from "@/components/header/Search";
import React from "react";


const Header: React.FC = () => {
	return <header className="fixed z-50 flex justify-between w-full px-5 py-4.25 bg-background-100 border border-border-100 shadow-sm">
		<Logo/>
		<Search/>
		<Account/>
	</header>;
};

export default Header;
